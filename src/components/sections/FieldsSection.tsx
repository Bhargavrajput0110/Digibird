"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FIELDS_HEADER, FIELDS_LIST } from "@/data/digibird";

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
                        <div className="md:col-span-4">
                          <div className="overflow-hidden rounded-[12px] bg-[#3A3A39] ring-1 ring-[#F4EFE9]/15">
                            {field.previewVideo ? (
                              <video
                                src={field.previewVideo}
                                poster={field.previewImage}
                                crossOrigin="anonymous"
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="aspect-[16/10] w-full object-cover"
                              />
                            ) : (
                              <img
                                src={field.previewImage}
                                alt={`${field.name} creative showcase`}
                                className="aspect-[16/10] w-full object-cover"
                              />
                            )}
                          </div>
                        </div>

                        <div className="space-y-4 md:col-span-5">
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
