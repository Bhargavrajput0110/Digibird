"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  FIELDS_LIST,
  type ProjectItem,
} from "@/data/digibird";
import { RevealMask } from "@/components/ui/RevealText";
import ProjectModal from "@/components/ui/ProjectModal";
import MagneticButton from "@/components/ui/MagneticButton";

// All 11 sectors matching "/ fields we've worked in" in exact order
const ORDERED_CATEGORIES = [
  "ALL",
  ...FIELDS_LIST.map((f) => f.name.toUpperCase()),
];

const FIELD_SLUG_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  FIELDS_LIST.map((f) => [f.slug, f.name.toUpperCase()])
);

function projectMatchesCategory(project: ProjectItem, category: string): boolean {
  if (category === "ALL") return true;
  const list = project.categories ?? [project.category];
  return list.includes(category);
}

function WorkVideoCard({
  project,
  idx,
  activeCategory,
  onSelect,
}: {
  project: ProjectItem;
  idx: number;
  activeCategory: string;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    const v = videoRef.current;
    if (!el || !v) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const displayCategory =
    activeCategory !== "ALL" && projectMatchesCategory(project, activeCategory)
      ? activeCategory
      : project.category;

  const reelCount = project.gallery.length;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(idx * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onSelect(project)}
      className="group flex flex-col cursor-pointer"
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor-mode="view"
        data-cursor-label="VIEW ↗"
        onClick={(e) => {
          e.preventDefault();
          onSelect(project);
        }}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#3A3A39] ring-1 ring-[#464645]/12"
      >
        {project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            poster={project.image}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/60 via-transparent to-[#1F1F1F]/20" />

        <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="rounded-full bg-[#1F1F1F]/65 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F4EFE9]/95 uppercase backdrop-blur-md">
            {String(reelCount).padStart(2, "0")}{" "}
            {reelCount === 1 ? "REEL" : "REELS"}
          </span>
        </div>
      </Link>

      <div className="mt-4 flex flex-1 items-start justify-between gap-4 border-b border-[#464645]/15 pb-5">
        <div>
          <p className="type-mono-small text-[#464645]/75">
            {displayCategory} / {project.tags.join(" · ")}
          </p>
          <h2 className="type-service mt-1.5 text-[#464645] group-hover:text-[#1F1F1F]">
            {project.title}
          </h2>
          <p className="type-body mt-2 max-w-[44ch] text-[#464645]/85">
            {project.summary}
          </p>
        </div>

        <span className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-[#464645]/30 text-[#464645] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#464645] group-hover:text-[#F4EFE9]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.article>
  );
}

export default function WorkExplorer() {
  const searchParams = useSearchParams();
  const fieldSlug = searchParams.get("field");

  const activeFieldObj = useMemo(
    () => FIELDS_LIST.find((f) => f.slug === fieldSlug) ?? null,
    [fieldSlug]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(() =>
    fieldSlug && FIELD_SLUG_TO_CATEGORY[fieldSlug]
      ? FIELD_SLUG_TO_CATEGORY[fieldSlug]
      : "ALL"
  );
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (fieldSlug && FIELD_SLUG_TO_CATEGORY[fieldSlug]) {
      setSelectedCategory(FIELD_SLUG_TO_CATEGORY[fieldSlug]);
    } else if (!fieldSlug) {
      setSelectedCategory("ALL");
    }
  }, [fieldSlug]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of ORDERED_CATEGORIES) {
      counts[cat] = FEATURED_PROJECTS.filter((p) =>
        projectMatchesCategory(p, cat)
      ).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () =>
      FEATURED_PROJECTS.filter((p) =>
        projectMatchesCategory(p, selectedCategory)
      ),
    [selectedCategory]
  );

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
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[#F4EFE9]/20 bg-[#3A3A39] p-6">
              <div>
                <p className="type-mono-small text-[#F4EFE9]/75">
                  INDUSTRY FOCUS · {activeFieldObj.index}
                </p>
                <h2 className="type-service mt-1 text-[#F4EFE9]">
                  {activeFieldObj.name}
                </h2>
                <p className="type-body mt-2 text-[#F4EFE9]/85">
                  {activeFieldObj.sampleClients} — {activeFieldObj.focus}
                </p>
              </div>
              <MagneticButton href="/work" variant="outline-charcoal">
                Clear filter
              </MagneticButton>
            </div>
          ) : (
            <p className="type-lead mt-8 max-w-[48ch] text-[#F4EFE9]/85">
              Campaigns, launch films, packaging systems and always-on feeds
              crafted across all 11 industries we serve.
            </p>
          )}
        </div>
      </section>

      {/* Filter & Case Study Grid on Cream */}
      <section className="section-space bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird">
          <div className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-[#464645]/15 pb-8">
            {ORDERED_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4.5 type-mono-small transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-[#464645] bg-[#464645] text-[#F4EFE9]"
                      : "border-[#464645]/30 bg-transparent text-[#464645] hover:border-[#464645]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] ${
                      active ? "text-[#F4EFE9]/75" : "text-[#464645]/55"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
            {filteredProjects.map((project, idx) => (
              <WorkVideoCard
                key={project.id}
                project={project}
                idx={idx}
                activeCategory={selectedCategory}
                onSelect={setModalProject}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </>
  );
}

