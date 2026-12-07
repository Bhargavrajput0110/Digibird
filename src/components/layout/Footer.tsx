import Link from "next/link";
import { FOOTER_SPEC, SITE_META } from "@/data/digibird";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import StudioStatusStamp from "@/components/ui/StudioStatusStamp";
import { RevealMask } from "@/components/ui/RevealText";

export default function Footer() {
  return (
    <footer className="bg-[#464645] text-[#F4EFE9] overflow-hidden">
      <div className="container-digibird border-t border-[#F4EFE9]/20 pt-14 pb-8 md:pt-16 md:pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Left column: Domain wordmark + direct contact */}
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/"
                className="type-wordmark inline-block text-[#F4EFE9] transition-opacity hover:opacity-85"
              >
                {SITE_META.domain}
              </Link>
              <StudioStatusStamp />
            </div>

            <div className="mt-6 flex flex-col gap-2 type-body text-[#F4EFE9]/85">
              <CopyEmailButton email={SITE_META.email} tone="cream" />
              {SITE_META.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] w-fit items-center transition-opacity hover:opacity-75"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          {/* Right columns: / pages & / social */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="type-mono-small mb-5 text-[#F4EFE9]/75">/ pages</p>
              <ul className="flex flex-col gap-1">
                {FOOTER_SPEC.pages.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center type-body text-[#F4EFE9] transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-mono-small mb-5 text-[#F4EFE9]/75">/ social</p>
              <ul className="flex flex-col gap-1">
                {FOOTER_SPEC.social.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center type-body text-[#F4EFE9] transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Brand Wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 border-t border-[#F4EFE9]/15 pt-6 pb-2 select-none md:mt-16"
        >
          <RevealMask>
            <span className="block pb-3 text-center font-bold tracking-[-0.04em] text-[#F4EFE9]/[0.09] text-[clamp(3.15rem,13.2vw,11.2rem)] leading-[1.04]">
              {SITE_META.domain}
            </span>
          </RevealMask>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#F4EFE9]/20 pt-6 sm:flex-row sm:items-center">
          <p className="type-mono-small text-[#F4EFE9]/75">
            {SITE_META.copyright}
          </p>

          <div className="flex items-center gap-6">
            {FOOTER_SPEC.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center type-mono-small text-[#F4EFE9]/85 underline decoration-[#F4EFE9]/40 underline-offset-4 transition-opacity hover:opacity-75"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
