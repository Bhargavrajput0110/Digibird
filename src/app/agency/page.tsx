import type { Metadata } from "next";
import { WHAT_WE_DO } from "@/data/digibird";
import { RevealBlock, RevealMask } from "@/components/ui/RevealText";
import InteractiveStatement from "@/components/ui/InteractiveStatement";
import ImpactSection from "@/components/sections/ImpactSection";
import HowWeFlySection from "@/components/sections/HowWeFlySection";
import FieldsSection from "@/components/sections/FieldsSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Agency — digibird.in",
  description:
    "Eight years, 120+ brands and 3000+ reels later. Meet the team bringing strategy, shoots and design under one roof.",
};

export default function AgencyPage() {
  return (
    <>
      {/* Charcoal Header */}
      <section className="section-space relative bg-[#464645] pt-[124px]! text-[#F4EFE9] md:pt-[152px]!">
        <div className="charcoal-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-digibird relative z-10">
          <p className="type-section-label mb-5 text-[#F4EFE9]/75">
            / the agency
          </p>
          <h1 className="type-section max-w-[14ch] text-[#F4EFE9]">
            <RevealMask>One roof.</RevealMask>
            <RevealMask delay={0.08}>Every frame.</RevealMask>
          </h1>
          <p className="type-lead mt-8 max-w-[44ch] text-[#F4EFE9]/85">
            Built for founders and brand teams tired of stitching together a
            separate strategist, videographer, and design studio.
          </p>
        </div>
      </section>

      {/* Narrative Band */}
      <section className="section-space bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">/ philosophy</p>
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
          </div>
        </div>
      </section>

      <ImpactSection />
      <HowWeFlySection />
      <div className="border-t border-[#464645]/15 pt-16">
        <FieldsSection />
      </div>
      <ContactSection />
    </>
  );
}

