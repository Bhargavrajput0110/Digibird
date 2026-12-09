"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  FIELDS_HEADER,
  FIELDS_LIST,
  type FieldVideoItem,
} from "@/data/digibird";

function FieldReelCarousel({
  fieldName,
  videos,
}: {
  fieldName: string;
  videos: FieldVideoItem[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const dragStartX = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const count = videos.length;
  const current = videos[activeIdx] ?? videos[0];
  const nextIdx = (activeIdx + 1) % count;
  const nextItem = count > 1 ? videos[nextIdx] : null;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    v.defaultMuted = true;
    v.playsInline = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [activeIdx, muted, current?.src]);

  const goPrev = () => setActiveIdx((i) => (i - 1 + count) % count);
  const goNext = () => setActiveIdx((i) => (i + 1) % count);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || count <= 1) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) < 32) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col gap-3.5"
    >
      <div className="flex items-center gap-3.5">
        {/* Active 9:16 Portrait Reel Frame — Swipeable */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${fieldName} portrait reel showcase`}
          className="relative aspect-[9/16] w-[212px] shrink-0 touch-pan-y select-none overflow-hidden rounded-[16px] bg-[#2B2B2A] ring-1 ring-[#F4EFE9]/20 shadow-2xl sm:w-[232px]"
        >
          <video
            ref={videoRef}
            key={current.src}
            src={current.src}
            poster={current.poster}
            preload="auto"
            autoPlay
            muted={muted}
            loop
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            className="h-full w-full object-cover"
          />

          {/* Top badge: reel counter + swipe hint */}
          <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#1F1F1F]/70 px-2.5 py-0.5 type-mono-small text-[10px] tracking-[0.08em] text-[#F4EFE9] backdrop-blur-sm">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute reel sound" : "Mute reel sound"}
              className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1F1F1F]/75 text-[#F4EFE9] backdrop-blur-sm transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Bottom gradient + active reel brand label & swipe nav */}
          <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#1A1A19]/92 via-[#1A1A19]/50 to-transparent px-3 pt-8 pb-3">
            <p className="truncate type-mono-small text-[11px] font-medium tracking-[0.04em] text-[#F4EFE9]">
              {current.label}
            </p>
            {count > 1 && (
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="type-mono-small text-[9.5px] tracking-[0.08em] text-[#F4EFE9]/65 uppercase">
                  Swipe reel
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous reel"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F4EFE9]/35 bg-[#1F1F1F]/60 text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next reel"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F4EFE9]/35 bg-[#1F1F1F]/60 text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Next Portrait Reel Peek Card (clickable to jump) */}
        {nextItem && (
          <button
            type="button"
            onClick={goNext}
            aria-label={`Play next reel: ${nextItem.label}`}
            className="group/peek relative hidden aspect-[9/16] w-[112px] shrink-0 overflow-hidden rounded-[12px] bg-[#2B2B2A] opacity-70 ring-1 ring-[#F4EFE9]/15 transition-all duration-300 hover:opacity-100 hover:-translate-y-0.5 cursor-pointer sm:block"
          >
            <img
              src={nextItem.poster}
              alt={nextItem.label}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover/peek:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1A1A19]/90 via-[#1A1A19]/25 to-transparent p-2.5 text-left">
              <span className="type-mono-small text-[9px] tracking-[0.08em] text-[#F4EFE9]/70 uppercase">
                Next →
              </span>
              <span className="mt-0.5 line-clamp-2 type-mono-small text-[10px] text-[#F4EFE9]">
                {nextItem.label}
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Direct Video Flow Selector Pills */}
      {count > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {videos.map((v, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={`${v.label}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[30px] rounded-full border px-3 py-1 type-mono-small text-[10.5px] transition-colors cursor-pointer ${
                  active
                    ? "border-[#F4EFE9] bg-[#F4EFE9] text-[#464645]"
                    : "border-[#F4EFE9]/25 text-[#F4EFE9]/75 hover:border-[#F4EFE9]/60 hover:text-[#F4EFE9]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")} · {v.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function FieldsSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const toggleRow = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section className="relative bg-[#F4EFE9] pb-[72px] text-[#464645] md:pb-[112px]">
      <div className="container-digibird">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 md:grid-cols-12 md:pb-10">
          <div className="md:col-span-8">
            <p className="type-section-label text-[#464645]/75">
              {FIELDS_HEADER.label}
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="type-lead text-[#464645]">{FIELDS_HEADER.intro}</p>
          </div>
        </div>

        {/* 11 Interactive Industry Rows with Mouthwash-Style Inline Accordion */}
        <div className="border-t border-[#464645]/15">
          {FIELDS_LIST.map((field) => {
            const isOpen = openSlug === field.slug;
            const isLongName = field.name.length > 20;
            const activeTitleTransform = isLongName
              ? "translate-x-[10px] scale-[1.04] md:translate-x-[14px] md:scale-x-[1.09] md:scale-y-[1.1]"
              : "translate-x-[12px] scale-[1.06] md:translate-x-[18px] md:scale-x-[1.24] md:scale-y-[1.15]";
            const hoverTitleTransform = isLongName
              ? "group-hover:translate-x-[10px] group-hover:scale-[1.04] md:group-hover:translate-x-[14px] md:group-hover:scale-x-[1.09] md:group-hover:scale-y-[1.1]"
              : "group-hover:translate-x-[12px] group-hover:scale-[1.06] md:group-hover:translate-x-[18px] md:group-hover:scale-x-[1.24] md:group-hover:scale-y-[1.15]";

            return (
              <div
                key={field.index}
                className={`border-b border-[#464645]/15 transition-colors duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "bg-[#464645] text-[#F4EFE9]"
                    : "hover:bg-[#464645] hover:text-[#F4EFE9]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleRow(field.slug)}
                  className="group relative flex min-h-[82px] w-full flex-col justify-between gap-2 px-3 py-6 text-left cursor-pointer md:flex-row md:items-center md:px-5 md:py-7"
                >
                  {/* Left: Index + Large Industry Name scaling wider & larger cleanly on hover/open */}
                  <div className="flex min-w-0 flex-1 items-baseline gap-6 md:gap-10 md:pr-6">
                    <span
                      className={`type-mono-small w-6 shrink-0 transition-colors duration-[380ms] ${
                        isOpen
                          ? "text-[#F4EFE9]/75"
                          : "text-[#464645]/75 group-hover:text-[#F4EFE9]/75"
                      }`}
                    >
                      {field.index}
                    </span>

                    <span
                      className={`type-field-row inline-block origin-left will-change-transform transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
                        isOpen ? activeTitleTransform : hoverTitleTransform
                      }`}
                    >
                      {field.name}
                    </span>
                  </div>

                  {/* Right: Mono description + arrow rotating 45 deg over 0.35s */}
                  <div className="flex shrink-0 items-center justify-between gap-6 pl-12 md:w-[32%] md:pl-0">
                    <span
                      className={`type-mono-small transition-colors duration-[350ms] ${
                        isOpen
                          ? "text-[#F4EFE9]/85"
                          : "text-[#464645]/75 group-hover:text-[#F4EFE9]/85"
                      }`}
                    >
                      {field.description}
                    </span>

                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-[350ms] ${
                        isOpen
                          ? "border-[#F4EFE9]/40"
                          : "border-transparent group-hover:border-[#F4EFE9]/30"
                      }`}
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className={`h-5 w-5 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "rotate-[135deg] text-[#F4EFE9]"
                            : "text-[#464645] group-hover:rotate-45 group-hover:text-[#F4EFE9]"
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Inline Accordion Preview Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 items-center gap-6 border-t border-[#F4EFE9]/15 px-4 pt-6 pb-8 md:grid-cols-12 md:gap-8 md:px-6 md:pt-7 md:pb-9">
                        <div className="md:col-span-5">
                          <FieldReelCarousel
                            fieldName={field.name}
                            videos={field.videos}
                          />
                        </div>

                        <div className="space-y-4 md:col-span-4">
                          <div>
                            <p className="type-mono-small text-[#F4EFE9]/75">
                              / notable work
                            </p>
                            <p className="type-body mt-1 text-[#F4EFE9]">
                              {field.sampleClients}
                            </p>
                          </div>
                          <div>
                            <p className="type-mono-small text-[#F4EFE9]/75">
                              / creative focus
                            </p>
                            <p className="type-body mt-1 text-[#F4EFE9]/85">
                              {field.focus}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 md:col-span-3 md:flex-col md:items-end">
                          <Link
                            href={`/work?field=${field.slug}`}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F4EFE9] px-5 type-nav text-[#464645] transition-colors hover:bg-[#E9E2D9]"
                          >
                            View field work →
                          </Link>
                          <Link
                            href={`/work/${field.featuredProjectSlug}`}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F4EFE9]/40 px-5 type-nav text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645]"
                          >
                            Read case study
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
