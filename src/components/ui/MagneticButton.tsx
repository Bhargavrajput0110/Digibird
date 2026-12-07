"use client";

import { type ReactNode } from "react";
import Link from "next/link";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "charcoal" | "cream" | "outline-cream" | "outline-charcoal";
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<
  NonNullable<MagneticButtonProps["variant"]>,
  string
> = {
  charcoal:
    "bg-[#464645] text-[#F4EFE9] hover:bg-[#1F1F1F] border border-transparent",
  cream:
    "bg-[#F4EFE9] text-[#464645] hover:bg-[#E9E2D9] border border-transparent",
  "outline-cream":
    "bg-transparent text-[#464645] border border-[#464645]/30 hover:bg-[#464645] hover:text-[#F4EFE9] hover:border-[#464645]",
  "outline-charcoal":
    "bg-transparent text-[#F4EFE9] border border-[#F4EFE9]/40 hover:bg-[#F4EFE9] hover:text-[#464645] hover:border-[#F4EFE9]",
};

export default function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "charcoal",
  className = "",
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const sharedClassName = `group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 type-nav transition-[background-color,color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none active:scale-[0.985] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        data-cursor-cta="true"
        className={sharedClassName}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      data-cursor-cta="true"
      className={sharedClassName}
    >
      {children}
    </button>
  );
}

