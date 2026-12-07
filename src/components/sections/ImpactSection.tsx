"use client";

import { IMPACT_STATS } from "@/data/digibird";
import CountUpStat from "@/components/ui/CountUpStat";
import { RevealBlock } from "@/components/ui/RevealText";

export default function ImpactSection() {
  return (
    <section className="section-space border-t border-[#464645]/15 bg-[#F4EFE9] text-[#464645]">
      <div className="container-digibird">
        <p className="type-section-label mb-10 text-[#464645]/75 md:mb-14">
          05 / our impact
        </p>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-5">
          {IMPACT_STATS.map((stat, idx) => (
            <RevealBlock
              key={stat.label}
              delay={idx * 0.08}
              className="group border-t border-[#464645]/20 pt-6 transition-colors duration-300 hover:border-[#464645]/45"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="text-[#464645]">
                  <CountUpStat target={stat.value} suffix={stat.suffix} />
                </div>
                <span className="type-mono-small mt-2 text-[#464645]/75">
                  0{idx + 1}
                </span>
              </div>
              <p className="type-mono-caption mt-3 text-[#464645]/75">
                {stat.label}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
