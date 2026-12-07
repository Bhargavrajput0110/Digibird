import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir:
      phase === PHASE_DEVELOPMENT_SERVER || Boolean(process.env.VERCEL)
        ? ".next"
        : ".next-prod",
    images: {
      unoptimized: true,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "pub-74f88e82cc2642048bdb9332ff02d189.r2.dev",
        },
        {
          protocol: "https",
          hostname: "*.r2.dev",
        },
        {
          protocol: "https",
          hostname: "media.digibird.in",
        },
      ],
    },
  };
}

