import crypto from "node:crypto";

const SECRET =
  process.env.CONTACT_CAPTCHA_SECRET ||
  process.env.TURNSTILE_SECRET_KEY ||
  "digibird-in-contact-shield-2026";

const MIN_HUMAN_MS = 1800;
const MAX_CHALLENGE_AGE_MS = 15 * 60 * 1000;

interface ChallengePayload {
  a: number;
  b: number;
  op: "+" | "-";
  iat: number;
  nonce: string;
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac("sha256", SECRET).update(payloadB64).digest("hex");
}

/**
 * Creates a stateless HMAC-signed arithmetic human verification challenge.
 */
export function createContactChallenge(): { prompt: string; token: string } {
  const op: "+" | "-" = crypto.randomInt(0, 2) === 0 ? "+" : "-";
  const a = op === "+" ? crypto.randomInt(4, 19) : crypto.randomInt(11, 24);
  const b = op === "+" ? crypto.randomInt(2, 14) : crypto.randomInt(2, 10);

  const payload: ChallengePayload = {
    a,
    b,
    op,
    iat: Date.now(),
    nonce: crypto.randomBytes(8).toString("hex"),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64);

  return {
    prompt: `${a} ${op} ${b}`,
    token: `${payloadB64}.${sig}`,
  };
}

/**
 * Verifies the signed challenge token, elapsed fill time, and user's answer.
 */
export function verifyContactChallenge(
  token: unknown,
  answer: unknown
): { ok: boolean; reason?: string } {
  if (typeof token !== "string" || typeof answer !== "string") {
    return { ok: false, reason: "Missing verification answer." };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { ok: false, reason: "Invalid verification token." };
  }

  const [payloadB64, providedSig] = parts;
  const expectedSig = signPayload(payloadB64);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { ok: false, reason: "Verification check could not be validated." };
  }

  let payload: ChallengePayload;
  try {
    payload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as ChallengePayload;
  } catch {
    return { ok: false, reason: "Malformed verification challenge." };
  }

  const now = Date.now();
  if (now - payload.iat > MAX_CHALLENGE_AGE_MS) {
    return { ok: false, reason: "Verification expired — please try the new check." };
  }
  if (now - payload.iat < MIN_HUMAN_MS) {
    return { ok: false, reason: "Please wait a moment and complete the verification check." };
  }

  const expectedAnswer =
    payload.op === "+" ? payload.a + payload.b : payload.a - payload.b;
  const parsedAnswer = Number.parseInt(answer.trim(), 10);
  if (!Number.isFinite(parsedAnswer) || parsedAnswer !== expectedAnswer) {
    return { ok: false, reason: "Incorrect verification answer — please try again." };
  }

  return { ok: true };
}
