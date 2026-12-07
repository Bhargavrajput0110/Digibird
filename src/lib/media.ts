const RAW_MEDIA_BASE =
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim().replace(/\/+$/, "") || "";

export const MEDIA_BASE_URL = RAW_MEDIA_BASE;

/**
 * Resolves a static asset path (e.g. "/images/hero-showreel.webp" or "/videos/stogus-coffee.mp4")
 * against `NEXT_PUBLIC_MEDIA_BASE_URL` (Cloudflare R2 public/custom domain) when set,
 * falling back cleanly to local `/public` paths when unset.
 */
export function mediaUrl(path: string): string {
  if (!path) return path;
  if (
    /^(https?:)?\/\//i.test(path) ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return RAW_MEDIA_BASE ? `${RAW_MEDIA_BASE}${normalized}` : normalized;
}

