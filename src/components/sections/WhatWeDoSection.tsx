"use client";

import { WHAT_WE_DO } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import { RevealBlock } from "@/components/ui/RevealText";
import InteractiveStatement from "@/components/ui/InteractiveStatement";

export default function WhatWeDoSection() {
  return (
    <section className="section-space bg-[#F4EFE9] text-[#464645]">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">
              {WHAT_WE_DO.label}
            </p>
          </div>

          <div className="md:col-span-9">
            <RevealBlock>
              <InteractiveStatement
                lead={WHAT_WE_DO.lead}
                faded={WHAT_WE_DO.faded}
                brandPhrases={WHAT_WE_DO.brandHighlights}
                accentPhrases={WHAT_WE_DO.wordHighlights}
              />
            </RevealBlock>

            <RevealBlock delay={0.1} className="mt-10">
              <MagneticButton href="/agency" variant="outline-cream">
                {WHAT_WE_DO.cta}
              </MagneticButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
