"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ProjectItem } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => {
      modalCardRef.current?.focus({ preventScroll: true });
    }, 30);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/80 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            ref={modalCardRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            tabIndex={0}
            className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto overscroll-contain rounded-[18px] bg-[#F4EFE9] text-[#464645] shadow-2xl focus:outline-none"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#464645]/15 bg-[#F4EFE9]/92 px-6 py-4 backdrop-blur-md md:px-8">
              <div className="flex items-center gap-3">
                <span className="type-mono-small text-[#464645]/75">
                  {project.category} / {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#464645]/30 text-[#464645] transition-colors hover:bg-[#464645] hover:text-[#F4EFE9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 md:p-10">
              <div className="relative aspect-[16/10] max-h-[380px] w-full overflow-hidden rounded-[16px] bg-[#2D2D2C] md:max-h-[440px]">
                <img
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
                />
                {project.video ? (
                  <video
                    key={project.video}
                    src={project.video}
                    poster={project.image}
                    crossOrigin="anonymous"
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="relative z-10 mx-auto h-full w-auto max-w-full object-contain shadow-2xl"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="relative z-10 h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="type-carousel-title text-[#464645]">
                    {project.title}
                  </h2>
                  <p className="type-mono-small mt-2 text-[#464645]/75">
                    {project.clientType} · {project.tags.join(" · ")}
                  </p>
                  <p className="type-lead mt-6 text-[#464645]/85">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-[#464645]/15 pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <div>
                    <p className="type-mono-small mb-3 text-[#464645]/75">
                      / deliverables
                    </p>
                    <ul className="flex flex-col gap-2">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="type-body flex items-start gap-2 text-[#464645]"
                        >
                          <span className="type-mono-small mt-0.5 text-[#464645]/75">
                            /
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-t border-[#464645]/15 pt-5">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="type-service text-[#464645]">
                          {m.value}
                        </div>
                        <div className="type-mono-small mt-1 text-[#464645]/75">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#464645]/15 pt-6">
                <span className="type-mono-small text-[#464645]/75">
                  {project.galleryCaption}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={`/work/${project.slug}`}
                    onClick={onClose}
                    variant="outline-cream"
                  >
                    Full case study
                  </MagneticButton>
                  <MagneticButton
                    href="/contact"
                    onClick={onClose}
                    variant="charcoal"
                  >
                    Start a similar project →
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

