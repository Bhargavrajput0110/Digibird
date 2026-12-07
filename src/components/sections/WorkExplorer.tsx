"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  FIELDS_LIST,
  REEL_ARCHIVE,
  type ProjectItem,
  type ReelShowcaseItem,
} from "@/data/digibird";
import { RevealMask } from "@/components/ui/RevealText";
import ProjectModal from "@/components/ui/ProjectModal";
import MagneticButton from "@/components/ui/MagneticButton";
import ParallaxFrame from "@/components/ui/ParallaxFrame";

const CATEGORIES = [
  "ALL",
  ...Array.from(new Set(FEATURED_PROJECTS.map((project) => project.category))),
];

const REEL_SECTORS = [
  "ALL",
  ...Array.from(new Set(REEL_ARCHIVE.map((reel) => reel.sector))),
];

export default function WorkExplorer() {
  const searchParams = useSearchParams();
  const fieldSlug = searchParams.get("field");

  const activeFieldObj = useMemo(
    () => FIELDS_LIST.find((f) => f.slug === fieldSlug) ?? null,
    [fieldSlug]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedReelSector, setSelectedReelSector] = useState<string>("ALL");
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [activeReel, setActiveReel] = useState<ReelShowcaseItem | null>(null);

  useEffect(() => {
    if (!activeFieldObj) {
      setSelectedReelSector("ALL");
      return;
    }
    const matchingSector = REEL_ARCHIVE.find(
      (r) => r.fieldSlug === activeFieldObj.slug
    )?.sector;
    setSelectedReelSector(matchingSector ?? "ALL");
  }, [activeFieldObj]);

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeReel]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const filteredReels = useMemo(() => {
    if (selectedReelSector === "ALL") return REEL_ARCHIVE;
    return REEL_ARCHIVE.filter((r) => r.sector === selectedReelSector);
  }, [selectedReelSector]);

  return (
    <>
      {/* Charcoal Subpage Hero */}
      <section
        data-nav-theme="dark"
        className="section-space relative bg-[#464645] pt-[124px]! text-[#F4EFE9] md:pt-[152px]!"
      >
        <div className="charcoal-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-digibird relative z-10">
          <p className="type-section-label mb-5 text-[#F4EFE9]/75">
            / selected work
          </p>
          <h1 className="type-section max-w-[14ch] text-[#F4EFE9]">
            <RevealMask>Work built to</RevealMask>
            <RevealMask delay={0.08}>stop a thumb.</RevealMask>
          </h1>

          {activeFieldObj ? (
            <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-[16px] border border-[#F4EFE9]/20 bg-[#3A3A39] p-6 md:grid-cols-12 md:p-8">
              <div className="md:col-span-7">
                <p className="type-mono-small text-[#F4EFE9]/75">
                  INDUSTRY FOCUS · {activeFieldObj.index}
                </p>
                <h2 className="type-service mt-1 text-[#F4EFE9]">
                  {activeFieldObj.name}
                </h2>
                <p className="type-body mt-2 text-[#F4EFE9]/90">
                  {activeFieldObj.sampleClients} — {activeFieldObj.focus}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={`/work/${activeFieldObj.featuredProjectSlug}`}
                    variant="cream"
                  >
                    Read related case study →
                  </MagneticButton>
                  <MagneticButton href="/work" variant="outline-charcoal">
                    Clear filter
                  </MagneticButton>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#262625] ring-1 ring-[#F4EFE9]/15">
                  <img
                    src={activeFieldObj.previewImage}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
                  />
                  {activeFieldObj.previewVideo ? (
                    <video
                      key={activeFieldObj.previewVideo}
                      src={activeFieldObj.previewVideo}
                      poster={activeFieldObj.previewImage}
                      crossOrigin="anonymous"
                      preload="metadata"
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="relative z-10 mx-auto h-full w-auto max-w-full object-contain shadow-2xl"
                    />
                  ) : (
                    <img
                      src={activeFieldObj.previewImage}
                      alt={activeFieldObj.name}
                      className="relative z-10 mx-auto h-full w-auto max-w-full object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p className="type-lead mt-8 max-w-[44ch] text-[#F4EFE9]/85">
              Campaigns, launch films, packaging systems and always-on feeds
              crafted across real estate, FMCG, hospitality and F&amp;B.
            </p>
          )}
        </div>
      </section>

      {/* Filter & Case Study Grid on Cream */}
      <section className="section-space bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird">
          <div className="mb-10 flex flex-wrap items-center gap-3 border-b border-[#464645]/15 pb-8">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] rounded-full border px-5 type-mono-small transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-[#464645] bg-[#464645] text-[#F4EFE9]"
                      : "border-[#464645]/30 bg-transparent text-[#464645] hover:border-[#464645]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setModalProject(project)}
                className="group cursor-pointer"
              >
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor-mode="view"
                  data-cursor-label="VIEW ↗"
                  onClick={(e) => {
                    e.preventDefault();
                    setModalProject(project);
                  }}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#2D2D2C] ring-1 ring-[#464645]/10"
                >
                  {project.image.includes("/posters/") ? (
                    <>
                      <img
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl"
                      />
                      <img
                        src={project.image}
                        alt={project.title}
                        className="relative z-10 mx-auto h-full w-auto max-w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </>
                  ) : (
                    <ParallaxFrame
                      src={project.image}
                      alt={project.title}
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  )}
                </Link>

                <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#464645]/15 pb-5">
                  <div>
                    <p className="type-mono-small text-[#464645]/75">
                      {project.category} / {project.tags.join(" · ")}
                    </p>
                    <h2 className="type-service mt-2 text-[#464645] group-hover:text-[#1F1F1F]">
                      {project.title}
                    </h2>
                    <p className="type-body mt-2 max-w-[46ch] text-[#464645]/85">
                      {project.summary}
                    </p>
                  </div>

                  <span className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#464645]/30 text-[#464645] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#464645] group-hover:text-[#F4EFE9]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Complete 1080p Client Reels Archive */}
          <div className="mt-20 border-t border-[#464645]/15 pt-14 md:mt-24 md:pt-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="type-mono-small text-[#464645]/75">
                  / client reels archive
                </p>
                <h2 className="type-service mt-2 text-[#464645]">
                  More shoots across every field
                </h2>
              </div>
              <p className="type-mono-small text-[#464645]/70">
                Click any reel to stream in 1080p
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {REEL_SECTORS.map((sec) => {
                const active = selectedReelSector === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSelectedReelSector(sec)}
                    className={`min-h-[38px] rounded-full border px-4 type-mono-small text-[11px] transition-colors duration-200 cursor-pointer ${
                      active
                        ? "border-[#464645] bg-[#464645] text-[#F4EFE9]"
                        : "border-[#464645]/25 bg-transparent text-[#464645]/80 hover:border-[#464645]"
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {filteredReels.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  data-cursor-mode="play"
                  data-cursor-label="PLAY"
                  className="group flex flex-col overflow-hidden rounded-[14px] border border-[#464645]/12 bg-[#E9E2D9]/55 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#464645]/30 hover:bg-[#E9E2D9] cursor-pointer"
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#262625]">
                    <img
                      src={reel.poster}
                      alt={`${reel.client} — ${reel.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181817]/80 via-transparent to-[#181817]/15" />
                    <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE9]/90 text-[#464645] shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                    <span className="type-mono-small absolute bottom-3.5 left-3.5 text-[10px] tracking-[0.12em] text-[#F4EFE9]/90">
                      {reel.sector}
                    </span>
                  </div>
                  <div className="p-3.5 md:p-4">
                    <p className="type-body font-medium text-[#464645] leading-snug">
                      {reel.client}
                    </p>
                    <p className="type-mono-small mt-1 truncate text-[11px] text-[#464645]/75">
                      {reel.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />

      {/* Lightbox Player for Client Archive Reels */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeReel.client} reel`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveReel(null)}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/88 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[440px] flex-col overflow-hidden rounded-[18px] border border-[#F4EFE9]/20 bg-[#262625] text-[#F4EFE9] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F4EFE9]/15 px-5 py-3.5">
                <div className="min-w-0 pr-3">
                  <p className="type-mono-small text-[10px] tracking-[0.12em] text-[#F4EFE9]/70">
                    {activeReel.sector}
                  </p>
                  <p className="truncate type-body font-medium text-[#F4EFE9]">
                    {activeReel.client}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close reel"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4EFE9]/30 text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[9/16] max-h-[78vh] w-full bg-black">
                <video
                  key={activeReel.video}
                  src={activeReel.video}
                  poster={activeReel.poster}
                  crossOrigin="anonymous"
                  preload="auto"
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
