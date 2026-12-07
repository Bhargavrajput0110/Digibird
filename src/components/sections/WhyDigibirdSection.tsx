"use client";

import { WHY_DIGIBIRD } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import { RevealBlock } from "@/components/ui/RevealText";
import InteractiveStatement from "@/components/ui/InteractiveStatement";

export default function WhyDigibirdSection() {
  return (
    <section className="section-space border-t border-[#464645]/15 bg-[#F4EFE9] text-[#464645]">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">
              {WHY_DIGIBIRD.label}
            </p>
          </div>

          <div className="md:col-span-9">
            <RevealBlock>
              <InteractiveStatement
                lead={WHY_DIGIBIRD.lead}
                faded={WHY_DIGIBIRD.faded}
                accentPhrases={WHY_DIGIBIRD.wordHighlights}
              />
            </RevealBlock>

            <RevealBlock delay={0.1} className="mt-10">
              <MagneticButton href="#contact" variant="charcoal">
                {WHY_DIGIBIRD.cta}
              </MagneticButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
