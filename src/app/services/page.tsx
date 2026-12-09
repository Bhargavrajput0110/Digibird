import type { Metadata } from "next";
import { SERVICES_LIST } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import { RevealBlock, RevealMask } from "@/components/ui/RevealText";
import InteractiveStatement from "@/components/ui/InteractiveStatement";
import HowWeFlySection from "@/components/sections/HowWeFlySection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Services — digibird.in",
  description:
    "Strategy, Social media, Shoots, and Design under one roof. One team from brief to monthly reporting.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Charcoal Header */}
      <section className="section-space relative bg-[#464645] pt-[124px]! text-[#F4EFE9] md:pt-[152px]!">
        <div className="charcoal-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-digibird relative z-10">
          <p className="type-section-label mb-5 text-[#F4EFE9]/75">
            / our services
          </p>
          <h1 className="type-section max-w-[14ch] text-[#F4EFE9]">
            <RevealMask>Strategy, shoots</RevealMask>
            <RevealMask delay={0.08}>and design.</RevealMask>
          </h1>
          <p className="type-lead mt-8 max-w-[44ch] text-[#F4EFE9]/85">
            Four disciplines engineered to operate as one continuous loop — so
            what we plan is what we shoot, and what we design elevates every
            post.
          </p>
        </div>
      </section>

      {/* Detailed Service Pillars on Cream */}
      <section className="bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird divide-y divide-[#464645]/15">
          {SERVICES_LIST.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className="section-space grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12"
            >
              <RevealBlock className="md:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[#3A3A39] ring-1 ring-[#464645]/12">
                  {service.video ? (
                    <video
                      src={service.video}
                      poster={service.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="loop-clip-motion h-full w-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/55 via-transparent to-transparent" />
                  {service.clientLabel && (
                    <div className="pointer-events-none absolute bottom-3.5 left-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1F1F]/65 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F4EFE9] uppercase backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F4EFE9]" />
                        {service.clientLabel}
                      </span>
                    </div>
                  )}
                </div>
              </RevealBlock>

              <RevealBlock delay={0.08} className="md:col-span-7">
                <p className="type-section-label text-[#464645]/75">
                  0{idx + 1} / discipline
                </p>
                <h2 className="type-principles mt-4 text-[#464645]">
                  {service.title}
                </h2>
                <InteractiveStatement
                  lead={service.description}
                  className="mt-6"
                />
                <p className="type-lead mt-6 text-[#464645]/85">
                  {service.overview}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#464645]/15 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="type-mono-small mb-3 text-[#464645]/75">
                      / deliverables
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="type-body text-[#464645]">
                          / {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="type-mono-small mb-3 text-[#464645]/75">
                      / cadence
                    </p>
                    <p className="type-body text-[#464645]/85">
                      {service.timeline}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <MagneticButton
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    variant="charcoal"
                  >
                    Enquire about {service.title} →
                  </MagneticButton>
                </div>
              </RevealBlock>
            </div>
          ))}
        </div>
      </section>

      <HowWeFlySection />
      <ContactSection />
    </>
  );
}

