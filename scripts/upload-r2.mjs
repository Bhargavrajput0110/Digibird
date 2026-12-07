import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";

const ROOT = process.cwd();
const IGNORE_FILES = new Set([
  ".keep",
  ".gitkeep",
  ".ds_store",
  "thumbs.db",
  "readme.txt",
  "readme.md",
]);

const MIME_TYPES = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
  ".pdf": "application/pdf",
  ".json": "application/json",
};

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function encodeRfc3986(str) {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase()
  );
}

function hmacSha256(key, data) {
  return crypto.createHmac("sha256", key).update(data).digest();
}

function sha256Hex(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function walkDir(dir, basePrefix = "") {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nextPrefix = basePrefix ? `${basePrefix}/${entry.name}` : entry.name;
      results.push(...walkDir(full, nextPrefix));
    } else if (entry.isFile()) {
      if (IGNORE_FILES.has(entry.name.toLowerCase())) continue;
      const key = basePrefix ? `${basePrefix}/${entry.name}` : entry.name;
      const stat = fs.statSync(full);
      results.push({ fullPath: full, key: key.replace(/\\/g, "/"), size: stat.size });
    }
  }
  return results;
}

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function signR2Put({
  accountId,
  bucket,
  key,
  accessKeyId,
  secretAccessKey,
  contentType,
}) {
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const region = "auto";
  const service = "s3";
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = "UNSIGNED-PAYLOAD";

  const encodedKey = key.split("/").map(encodeRfc3986).join("/");
  const canonicalUri = `/${bucket}/${encodedKey}`;
  const canonicalHeaders =
    `content-type:${contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return {
    url: `https://${host}${canonicalUri}`,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
  };
}

async function main() {
  loadEnvFile(path.join(ROOT, ".env.local"));
  loadEnvFile(path.join(ROOT, ".env"));

  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const skipPublic = args.includes("--no-public");

  const dirFlagIdx = args.indexOf("--dir");
  const customDir =
    dirFlagIdx >= 0 && args[dirFlagIdx + 1]
      ? path.resolve(ROOT, args[dirFlagIdx + 1])
      : null;

  const accountId =
    process.env.R2_ACCOUNT_ID || "d408190a489f769581615d62545f5fc9";
  const bucket = process.env.R2_BUCKET || "digibird-web-content";
  const publicUrl = (
    process.env.R2_PUBLIC_URL ||
    "https://pub-74f88e82cc2642048bdb9332ff02d189.r2.dev"
  ).replace(/\/+$/, "");
  const accessKeyId = process.env.R2_ACCESS_KEY_ID || "";
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || "";

  // Merge queue: public/images/* -> media-upload/* -> custom --dir (later wins on same key)
  const queued = new Map();

  if (!skipPublic) {
    for (const item of walkDir(path.join(ROOT, "public", "images"), "images")) {
      queued.set(item.key, item);
    }
  }

  for (const item of walkDir(path.join(ROOT, "media-upload"))) {
    queued.set(item.key, item);
  }

  if (customDir) {
    if (!fs.existsSync(customDir)) {
      console.error(`Custom directory not found: ${customDir}`);
      process.exit(1);
    }
    for (const item of walkDir(customDir)) {
      queued.set(item.key, item);
    }
  }

  const files = Array.from(queued.values()).sort((a, b) =>
    a.key.localeCompare(b.key)
  );

  if (files.length === 0) {
    console.log("No files found to upload.");
    return;
  }

  if (!dryRun && (!accessKeyId || !secretAccessKey)) {
    console.error(
      "Missing R2_ACCESS_KEY_ID or R2_SECRET_ACCESS_KEY in .env.local.\n" +
        "Create an R2 API Token (Object Read & Write for digibird-web-content) in Cloudflare Dashboard -> R2 -> Manage API Tokens,\n" +
        "paste those two keys into .env.local, and run `npm run r2:upload` again."
    );
    process.exit(1);
  }

  console.log(
    `${dryRun ? "[DRY-RUN] " : ""}Target bucket: ${bucket} (${files.length} files)`
  );

  const manifest = {};

  for (const item of files) {
    const contentType = getMimeType(item.fullPath);
    const cdnUrl = `${publicUrl}/${item.key}`;

    if (dryRun) {
      console.log(
        `  -> ${item.key} (${contentType}, ${(item.size / 1024).toFixed(1)} KB) => ${cdnUrl}`
      );
      manifest[item.key] = cdnUrl;
      continue;
    }

    const signed = signR2Put({
      accountId,
      bucket,
      key: item.key,
      accessKeyId,
      secretAccessKey,
      contentType,
    });

    const stream = Readable.toWeb(fs.createReadStream(item.fullPath));
    const res = await fetch(signed.url, {
      method: "PUT",
      headers: {
        ...signed.headers,
        "Content-Length": String(item.size),
      },
      body: stream,
      duplex: "half",
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Upload failed (${res.status}) for ${item.key}: ${errText}`);
    }

    console.log(
      `  [OK] ${item.key} (${(item.size / 1024).toFixed(1)} KB) -> ${cdnUrl}`
    );
    manifest[item.key] = cdnUrl;
  }

  if (!dryRun) {
    const outPath = path.join(ROOT, "r2-manifest.json");
    fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
    console.log(`\nSaved upload manifest to r2-manifest.json.`);
    console.log(
      `Next: set NEXT_PUBLIC_MEDIA_BASE_URL=${publicUrl} in .env.local and rebuild/restart.`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
