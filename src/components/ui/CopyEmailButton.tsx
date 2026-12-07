"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  tone?: "charcoal" | "cream";
}

function fallbackCopyText(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function CopyEmailButton({
  email,
  tone = "cream",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      ok = fallbackCopyText(email);
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const linkClass =
    tone === "cream"
      ? "text-[#F4EFE9]/85 hover:text-[#F4EFE9]"
      : "text-[#464645] hover:text-[#1F1F1F]";

  const btnClass =
    tone === "cream"
      ? "border-[#F4EFE9]/30 text-[#F4EFE9]/75 hover:border-[#F4EFE9] hover:text-[#F4EFE9]"
      : "border-[#464645]/25 text-[#464645]/75 hover:border-[#464645] hover:text-[#1F1F1F]";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className={`inline-flex min-h-[44px] items-center type-body transition-colors ${linkClass}`}
      >
        {email}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
        className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3 py-1 type-mono-small text-[11px] transition-colors cursor-pointer ${btnClass}`}
      >
        {copied ? (
          <>
            <Check className="h-3 w-3" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
