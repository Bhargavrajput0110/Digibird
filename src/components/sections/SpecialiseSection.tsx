"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SERVICES_LIST, SPECIALISE_HEADER } from "@/data/digibird";
import { RevealBlock } from "@/components/ui/RevealText";
import { mediaUrl } from "@/lib/media";

interface ServiceClientClip {
  label: string;
  poster: string;
  video: string;
}

// 100% real Digibird client shoots & reels per discipline (zero generic/stock imagery)
const SERVICE_CLIENT_CLIPS: Record<string, ServiceClientClip[]> = {
  strategy: [
    {
      label: "Raamah Group",
      poster: mediaUrl("/posters/raamah-group.jpg"),
      video: mediaUrl("/videos/raamah-group.mp4"),
    },
    {
      label: "Sherwoods",
      poster: mediaUrl("/posters/sherwoods.jpg"),
      video: mediaUrl("/videos/sherwoods.mp4"),
    },
    {
      label: "Anmol Construction",
      poster: mediaUrl("/posters/anmol-residences.jpg"),
      video: mediaUrl("/videos/anmol-residences.mp4"),
    },
  ],
  "social-media": [
    {
      label: "Stogus Coffee",
      poster: mediaUrl("/posters/stogus-coffee.jpg"),
      video: mediaUrl("/videos/stogus-coffee.mp4"),
    },
    {
      label: "Basalt Paradise",
      poster: mediaUrl("/posters/basalt-getaway.jpg"),
      video: mediaUrl("/videos/basalt-getaway.mp4"),
    },
    {
      label: "Taste of Vadodara",
      poster: mediaUrl("/posters/taste-of-vadodara.jpg"),
      video: mediaUrl("/videos/taste-of-vadodara.mp4"),
    },
  ],
  shoots: [
    {
      label: "On-Set Studio BTS",
      poster: mediaUrl("/posters/fashion-bts.jpg"),
      video: mediaUrl("/videos/fashion-bts.mp4"),
    },
    {
      label: "Spyran Masala",
      poster: mediaUrl("/posters/spyran-reel-16.jpg"),
      video: mediaUrl("/videos/spyran-reel-16.mp4"),
    },
    {
      label: "Vadodara Navratri",
      poster: mediaUrl("/posters/credai-navratri.jpg"),
      video: mediaUrl("/videos/credai-navratri.mp4"),
    },
  ],
  design: [
    {
      label: "D'lore Studio",
      poster: mediaUrl("/posters/dlore-fashion.jpg"),
      video: mediaUrl("/videos/dlore-fashion.mp4"),
    },
    {
      label: "Lakshmi Vilas Palace",
      poster: mediaUrl("/posters/lvp-visarjan.jpg"),
      video: mediaUrl("/videos/lvp-visarjan.mp4"),
    },
    {
      label: "Fairfield by Marriott",
      poster: mediaUrl("/posters/fairfield-marriott.jpg"),
      video: mediaUrl("/videos/fairfield-marriott.mp4"),
    },
  ],
};

function ServiceMediaScrubber({
  id,
  title,
  fallbackPoster,
  fallbackVideo,
  fallbackLabel,
}: {
  id: string;
  title: string;
  fallbackPoster: string;
  fallbackVideo?: string;
  fallbackLabel?: string;
}) {
  const clips: ServiceClientClip[] = SERVICE_CLIENT_CLIPS[id] ?? [
    {
      label: fallbackLabel ?? title,
      poster: fallbackPoster,
      video: fallbackVideo ?? "",
    },
  ];
  const [hovering, setHovering] = useState(false);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeClip = clips[frameIndex] ?? clips[0];

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, activeClip.video]);

  useEffect(() => {
    if (hovering || clips.length <= 1 || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const idTimer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % clips.length);
    }, 5200);
    return () => window.clearInterval(idTimer);
  }, [hovering, clips.length, inView]);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(0.999, (e.clientX - rect.left) / Math.max(rect.width, 1))
    );
    setScrubProgress(ratio);
    setFrameIndex(Math.floor(ratio * clips.length));
  };

  return (
    <Link
      ref={cardRef}
      href={`/services#${id}`}
      aria-label={`${title} service details`}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovering(false);
        setScrubProgress(0);
      }}
      className="relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#3A3A39] ring-1 ring-[#464645]/12 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
    >
      <div className="relative h-full w-full">
        {activeClip.video ? (
          <video
            ref={videoRef}
            key={activeClip.video}
            src={activeClip.video}
            poster={activeClip.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={activeClip.poster}
            alt={`${title} — ${activeClip.label}`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/65 via-transparent to-[#1F1F1F]/25" />
      </div>

      {/* Real client work credit pill */}
      <div className="pointer-events-none absolute top-3 left-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1F1F]/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F4EFE9]/95 uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F4EFE9]/85" />
          {activeClip.label}
        </span>
      </div>

      {/* Subtle carousel / scrub indicator dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center gap-1.5"
      >
        {clips.map((clip, i) => (
          <span
            key={clip.video || clip.poster}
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
                fallbackPoster={service.image}
                fallbackVideo={service.video}
                fallbackLabel={service.clientLabel}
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
