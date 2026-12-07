import React from "react";

import { mediaUrl } from "@/lib/media";

interface BrandMarkProps {
  word?: string;
  className?: string;
  iconOnly?: boolean;
  tone?: "charcoal" | "cream";
}

/**
 * Exact Digibird soaring bird crest + 700-weight wordmark from the client PDF.
 */
export function BirdIcon({
  className = "h-[16px] w-[26px]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1.2 13.8C6.6 11.4 11.1 7.6 14.1 2.2C16.2 8.1 21.8 12.6 30.6 8.4C26.2 16.2 18.6 20.1 11.4 19.6C6.7 19.3 3.2 17.1 1.2 13.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function BrandMark({
  word = "digibird.in",
  className = "",
  iconOnly = false,
  tone = "charcoal",
}: BrandMarkProps) {
  if (iconOnly) {
    const colorClass = tone === "cream" ? "text-[#F4EFE9]" : "text-[#464645]";
    return (
      <span
        className={`inline-flex items-center select-none ${colorClass} ${className}`}
      >
        <BirdIcon className="h-[19px] w-[30px] shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    );
  }

  const logoSrc =
    tone === "cream"
      ? "/digibird-logo/digibird-logo-cream.png"
      : "/digibird-logo/digibird-logo.png";

  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
    >
      <img
        src={mediaUrl(logoSrc)}
        alt={`${word} — Growing Future Brands`}
        width={820}
        height={301}
        decoding="async"
        className="h-[28px] w-auto shrink-0 object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03] md:h-[32px]"
      />
    </span>
  );
}

