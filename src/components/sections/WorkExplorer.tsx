"use client";

import { useMemo, useState } from "react";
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
import ParallaxFrame from "@/components/ui/ParallaxFrame";

const CATEGORIES = [
  "ALL",
  ...Array.from(new Set(FEATURED_PROJECTS.map((project) => project.category))),
];

export default function WorkExplorer() {
  const searchParams = useSearchParams();
  const fieldSlug = searchParams.get("field");

  const activeFieldObj = useMemo(
    () => FIELDS_LIST.find((f) => f.slug === fieldSlug) ?? null,
    [fieldSlug]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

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
            <p className="type-lead mt-8 max-w-[44ch] text-[#F4EFE9]/85">
              Campaigns, launch films, packaging systems and always-on feeds
              crafted across real estate, FMCG, hospitality and lifestyle.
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
        </div>
      </section>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </>
  );
}

