"use client";

import { useState } from "react";
import { HOW_WE_FLY } from "@/data/digibird";
import { RevealMask } from "@/components/ui/RevealText";

export default function HowWeFlySection() {
  const [activeRule, setActiveRule] = useState<string | null>(null);

  return (
    <section className="border-t border-[#464645]/15 bg-[#F4EFE9] pt-[98px] pb-14 text-[#464645] md:pt-[104px] md:pb-16">
      <div className="container-digibird">
        {/* Asymmetric Header */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:mb-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">
              {HOW_WE_FLY.label}
            </p>
          </div>

          <div className="md:col-span-9">
            <h2 className="type-principles max-w-[20ch] text-[#464645]">
              <RevealMask>Five rules every</RevealMask>
              <RevealMask delay={0.08}>Digibird.in project follows.</RevealMask>
            </h2>
          </div>
        </div>

        {/* Interactive Flex-Accordion Principle Cards (Equal width -> 2.15x Charcoal expansion on hover/focus) */}
        <div
          onMouseLeave={() => setActiveRule(null)}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-4"
        >
          {HOW_WE_FLY.rules.map((rule) => {
            const isExpanded = activeRule === rule.index;
            const hasActive = activeRule !== null;

            return (
              <div
                key={rule.index}
                tabIndex={0}
                onMouseEnter={() => setActiveRule(rule.index)}
                onFocus={() => setActiveRule(rule.index)}
                onBlur={() => setActiveRule(null)}
                className={`relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[16px] border p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none md:min-h-[268px] md:p-6 ${isExpanded
                    ? "lg:flex-[2.15] border-[#464645] bg-[#464645] text-[#F4EFE9] shadow-[0_24px_56px_-24px_rgba(31,31,31,0.45)]"
                    : hasActive
                      ? "lg:flex-[0.88] border-[#464645]/10 bg-[#E9E2D9] text-[#464645]"
                      : "lg:flex-1 border-[#464645]/10 bg-[#E9E2D9] text-[#464645]"
                  }`}
              >
                <div
                  className={`flex items-center justify-between border-b pb-4 transition-colors duration-300 ${isExpanded ? "border-[#F4EFE9]/20" : "border-[#464645]/15"
                    }`}
                >
                  <span
                    className={`type-mono-small transition-colors duration-300 ${isExpanded ? "text-[#F4EFE9]/75" : "text-[#464645]/75"
                      }`}
                  >
                    {rule.index}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${isExpanded ? "bg-[#F4EFE9]" : "bg-[#464645]/35"
                      }`}
                  />
                </div>

                {/* Oversized architectural numeral rising cleanly inside active Charcoal card */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-14 right-6 font-medium tracking-[-0.04em] text-[68px] leading-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                      ? "translate-y-0 opacity-15 text-[#F4EFE9]"
                      : "translate-y-4 opacity-0 text-[#464645]"
                    }`}
                >
                  {rule.index}
                </span>

                <div className="relative z-10 mt-10">
                  <h3 className="type-card-title">{rule.title}</h3>
                  <p
                    className={`type-body mt-3 transition-colors duration-300 ${isExpanded ? "text-[#F4EFE9]/85" : "text-[#464645]/85"
                      }`}
                  >
                    {rule.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
