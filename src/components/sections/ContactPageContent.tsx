"use client";

import { useSearchParams } from "next/navigation";
import ContactSection from "@/components/sections/ContactSection";

const FAQS = [
  {
    q: "How soon can we start after sending a brief?",
    a: "We reply within two working days to schedule a discovery call. Once aligned, strategy onboarding begins within the same week.",
  },
  {
    q: "Do you handle shoots outside your home city?",
    a: "Yes. While our studio team regularly shoots across Gujarat and Mumbai, we travel nationwide for property walkthroughs, hospitality retreats, and brand campaigns.",
  },
  {
    q: "Can we engage Digibird.in for a single launch or packaging project?",
    a: "Yes. Alongside monthly retainers, we take on focused campaign launches, identity systems, and production sprints.",
  },
];

export default function ContactPageContent() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? undefined;

  return (
    <>
      <ContactSection preselectedService={service} isTopPage />

      <section className="section-space bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">/ before we talk</p>
          </div>
          <div className="divide-y divide-[#464645]/15 border-y border-[#464645]/15 md:col-span-9">
            {FAQS.map((item) => (
              <div key={item.q} className="py-7">
                <h2 className="type-card-title text-[#464645]">{item.q}</h2>
                <p className="type-body mt-2.5 text-[#464645]/85">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

