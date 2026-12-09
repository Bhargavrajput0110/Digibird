"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SERVICES_LIST, SPECIALISE_HEADER } from "@/data/digibird";
import { RevealBlock } from "@/components/ui/RevealText";
import { mediaUrl } from "@/lib/media";

// Multi-frame contact sheet sequence per discipline with gentle auto-carousel + manual hover scrub
const SERVICE_REEL_FRAMES: Record<string, string[]> = {
  strategy: [
    mediaUrl("/images/service-strategy.webp"),
    mediaUrl("/posters/raamah-group.jpg"),
    mediaUrl("/posters/anmol-residences.jpg"),
  ],
  "social-media": [
    mediaUrl("/images/service-social.webp"),
    mediaUrl("/posters/stogus-coffee.jpg"),
    mediaUrl("/posters/basalt-paradise.jpg"),
  ],
  shoots: [
    mediaUrl("/images/service-shoots.webp"),
    mediaUrl("/posters/credai-navratri.jpg"),
    mediaUrl("/posters/fairfield-marriott.jpg"),
  ],
  design: [
    mediaUrl("/images/service-design.webp"),
    mediaUrl("/images/project-spyran.webp"),
    mediaUrl("/posters/dlore-fashion.jpg"),
  ],
};

function ServiceMediaScrubber({
  id,
  title,
  fallbackSrc,
}: {
  id: string;
  title: string;
  fallbackSrc: string;
}) {
  const frames = SERVICE_REEL_FRAMES[id] ?? [fallbackSrc];
  const [hovering, setHovering] = useState(false);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (hovering || frames.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const idTimer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 3400);
    return () => window.clearInterval(idTimer);
  }, [hovering, frames.length]);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(0.999, (e.clientX - rect.left) / Math.max(rect.width, 1))
    );
    setScrubProgress(ratio);
    setFrameIndex(Math.floor(ratio * frames.length));
  };

  return (
    <Link
      href={`/services#${id}`}
      aria-label={`${title} service details`}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovering(false);
        setScrubProgress(0);
      }}
      className="relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#E9E2D9] ring-1 ring-[#464645]/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
    >
      <div className="relative h-full w-full">
        {frames.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${title} studio frame ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              i === frameIndex ? "opacity-100 scale-[1.02]" : "opacity-0 scale-100"
            }`}
          />
        ))}
      </div>

      {/* Subtle carousel / scrub indicator dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center gap-1.5"
      >
        {frames.map((_, i) => (
          <span
            key={i}
            className={`h-[2.5px] flex-1 rounded-full transition-all duration-300 ${
              i === frameIndex ? "bg-[#F4EFE9]" : "bg-[#F4EFE9]/35"
            }`}
          />
        ))}
      </div>

      {hovering && (
        <div
          aria-hidden="true"
          style={{ width: `${Math.max(12, Math.round(scrubProgress * 100))}%` }}
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[#F4EFE9] transition-[width] duration-75"
        />
      )}
    </Link>
  );
}

export default function SpecialiseSection() {
  return (
    <section className="border-t border-[#464645]/15 bg-[#F4EFE9] pt-[96px] pb-14 text-[#464645] md:pt-[104px] md:pb-16">
      <div className="container-digibird">
        {/* Header Row */}
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4 md:mb-9">
          <p className="type-section-label text-[#464645]/75">
            {SPECIALISE_HEADER.label}
          </p>

          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center type-mono-small text-[#464645] underline decoration-[#464645]/35 underline-offset-4 transition-colors hover:text-[#1F1F1F]"
          >
            {SPECIALISE_HEADER.linkLabel}
          </Link>
        </div>

        {/* 4-Column Services Grid (20px gap per spec) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_LIST.map((service, idx) => (
            <RevealBlock
              key={service.id}
              delay={idx * 0.06}
              className="group flex flex-col"
            >
              <ServiceMediaScrubber
                id={service.id}
                title={service.title}
                fallbackSrc={service.image}
              />

              {/* Title & Index */}
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="type-service text-[#464645]">
                  <Link
                    href={`/services#${service.id}`}
                    className="transition-colors hover:text-[#1F1F1F]"
                  >
                    {service.title}
                  </Link>
                </h3>
                <span className="type-mono-small text-[#464645]/75">
                  0{idx + 1}
                </span>
              </div>

              <p className="type-body mt-2 text-[#464645]/85">
                {service.description}
              </p>

              {/* Deliverable list prefixed with / */}
              <ul className="mt-4 flex flex-col gap-1.5 border-t border-[#464645]/15 pt-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="type-mono-small text-[#464645]/75"
                  >
                    / {item}
                  </li>
                ))}
              </ul>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
