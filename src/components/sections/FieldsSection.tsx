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

function FieldReelCard({
  item,
  index,
  isUnmuted,
  stripVisible,
  onToggleMute,
}: {
  item: FieldVideoItem;
  index: number;
  isUnmuted: boolean;
  stripVisible: boolean;
  onToggleMute: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !isUnmuted;
    v.defaultMuted = true;
    v.playsInline = true;
    if (stripVisible) {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  }, [isUnmuted, stripVisible, item.src]);

  return (
    <div className="relative aspect-[9/16] w-[196px] flex-none snap-start overflow-hidden rounded-[14px] bg-[#2B2B2A] ring-1 ring-[#F4EFE9]/20 shadow-xl sm:w-[216px] lg:w-[232px]">
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        preload="metadata"
        autoPlay
        muted={!isUnmuted}
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#1F1F1F]/70 px-2.5 py-0.5 type-mono-small text-[10px] tracking-[0.08em] text-[#F4EFE9] backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-label={
            isUnmuted
              ? `Mute ${item.label} reel sound`
              : `Unmute ${item.label} reel sound`
          }
          className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1F1F1F]/75 text-[#F4EFE9] backdrop-blur-sm transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
        >
          {isUnmuted ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <div className="pointer-events-none absolute right-0 bottom-0 left-0 bg-gradient-to-t from-[#1A1A19]/92 via-[#1A1A19]/45 to-transparent px-3 pt-10 pb-3">
        <p className="truncate type-mono-small text-[11px] font-medium tracking-[0.04em] text-[#F4EFE9]">
          {item.label}
        </p>
      </div>
    </div>
  );
}

function FieldReelStrip({
  fieldName,
  videos,
}: {
  fieldName: string;
  videos: FieldVideoItem[];
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
  }>({ active: false, startX: 0, startScroll: 0 });
  const [unmutedIdx, setUnmutedIdx] = useState<number | null>(null);
  const [stripVisible, setStripVisible] = useState(true);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(videos.length > 4);

  const syncScrollButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncScrollButtons();
    const io = new IntersectionObserver(
      ([entry]) => setStripVisible(entry.isIntersecting),
      { threshold: 0.05, rootMargin: "120px 0px" }
    );
    io.observe(el);
    window.addEventListener("resize", syncScrollButtons);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", syncScrollButtons);
    };
  }, [videos.length]);

  const scrollStrip = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="type-mono-small text-[11px] tracking-[0.08em] text-[#F4EFE9]/70 uppercase">
          / reel flow · {String(videos.length).padStart(2, "0")}{" "}
          {videos.length === 1 ? "reel" : "reels"} (9:16 portrait)
        </p>

        {(canScrollPrev || canScrollNext) && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              disabled={!canScrollPrev}
              aria-label={`Scroll ${fieldName} reels left`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F4EFE9]/35 bg-[#3A3A39] text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              disabled={!canScrollNext}
              aria-label={`Scroll ${fieldName} reels right`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F4EFE9]/35 bg-[#3A3A39] text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollerRef}
        onScroll={syncScrollButtons}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = scrollerRef.current;
          if (!el) return;
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startScroll: el.scrollLeft,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const el = scrollerRef.current;
          if (!el) return;
          const dx = e.clientX - dragRef.current.startX;
          if (Math.abs(dx) > 6) {
            el.scrollLeft = dragRef.current.startScroll - dx;
          }
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${fieldName} portrait reels`}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {videos.map((v, idx) => (
          <FieldReelCard
            key={`${v.src}-${idx}`}
            item={v}
            index={idx}
            isUnmuted={unmutedIdx === idx}
            stripVisible={stripVisible}
            onToggleMute={() =>
              setUnmutedIdx((prev) => (prev === idx ? null : idx))
            }
          />
        ))}
      </div>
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
                      <div className="space-y-6 border-t border-[#F4EFE9]/15 px-4 pt-5 pb-8 md:px-6 md:pt-6 md:pb-9">
                        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:items-center lg:gap-6">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-6">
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

                          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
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

                        <FieldReelStrip
                          fieldName={field.name}
                          videos={field.videos}
                        />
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
