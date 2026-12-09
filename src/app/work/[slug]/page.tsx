import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import { RevealBlock, RevealMask } from "@/components/ui/RevealText";
import InteractiveStatement from "@/components/ui/InteractiveStatement";
import ContactSection from "@/components/sections/ContactSection";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study — digibird.in" };
  return {
    title: `${project.title} — Work — digibird.in`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = FEATURED_PROJECTS[index];
  const nextProject = FEATURED_PROJECTS[(index + 1) % FEATURED_PROJECTS.length];

  return (
    <>
      {/* Charcoal Opening Monograph Header */}
      <section className="section-space relative bg-[#464645] pt-[124px]! text-[#F4EFE9] md:pt-[152px]!">
        <div className="charcoal-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-digibird relative z-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 type-mono-small text-[#F4EFE9]/85 transition-opacity hover:opacity-75"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All work</span>
            </Link>

            <span className="type-mono-small text-[#F4EFE9]/75">
              {project.category} · {project.year}
            </span>
          </div>

          <h1 className="type-section uppercase text-[#F4EFE9]">
            <RevealMask>{project.title}</RevealMask>
          </h1>

          <p className="type-mono-caption mt-4 text-[#F4EFE9]/75">
            {project.clientType} / {project.tags.join(" · ")}
          </p>

          <InteractiveStatement
            lead={project.summary}
            theme="dark"
            className="mt-8 max-w-[34ch]"
          />
        </div>
      </section>

      {/* Split-Screen Editorial Stream (Pentagram / Koto Style) */}
      <section className="section-space bg-[#F4EFE9] text-[#464645]">
        <div className="container-digibird">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Left Archival Metadata & Narrative */}
            <aside className="lg:col-span-5">
              <div className="space-y-8 lg:sticky lg:top-28">
                <div className="grid grid-cols-3 gap-4 border-t border-b border-[#464645]/15 py-6">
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

                <div>
                  <p className="type-mono-small mb-2 text-[#464645]/75">
                    / the challenge
                  </p>
                  <p className="type-body text-[#464645]/85">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <p className="type-mono-small mb-2 text-[#464645]/75">
                    / the approach
                  </p>
                  <p className="type-body text-[#464645]/85">
                    {project.approach}
                  </p>
                </div>

                <div className="border-t border-[#464645]/15 pt-6">
                  <p className="type-mono-small mb-3 text-[#464645]/75">
                    / deliverables
                  </p>
                  <ul className="space-y-2">
                    {project.deliverables.map((item) => (
                      <li key={item} className="type-body text-[#464645]">
                        / {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <MagneticButton href="/contact" variant="charcoal">
                    Start a similar project →
                  </MagneticButton>
                </div>
              </div>
            </aside>

            {/* Right Media Gallery Plates — Playable Reels + Visuals */}
            <div className="space-y-8 lg:col-span-7">
              {project.gallery.length > 0 ? (
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {project.gallery.map((frame, i) => (
                    <RevealBlock key={frame.caption} delay={i * 0.06}>
                      <figure>
                        {frame.video ? (
                          <div className="overflow-hidden rounded-[16px] bg-[#2B2B2A] ring-1 ring-[#464645]/15 shadow-lg">
                            <video
                              src={frame.video}
                              poster={frame.image}
                              preload="metadata"
                              controls
                              autoPlay
                              muted
                              loop
                              playsInline
                              disableRemotePlayback
                              className="aspect-[9/16] w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="overflow-hidden rounded-[16px] bg-[#E9E2D9] ring-1 ring-[#464645]/10">
                            <img
                              src={frame.image}
                              alt={frame.caption}
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                        )}
                        <figcaption className="type-mono-small mt-3 text-[#464645]/75">
                          {frame.caption}
                        </figcaption>
                      </figure>
                    </RevealBlock>
                  ))}
                </div>
              ) : (
                project.video && (
                  <RevealBlock>
                    <figure>
                      <div className="overflow-hidden rounded-[16px] bg-[#2B2B2A] ring-1 ring-[#464645]/15">
                        <video
                          src={project.video}
                          poster={project.image}
                          preload="metadata"
                          controls
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="aspect-[9/16] max-h-[620px] w-full object-cover"
                        />
                      </div>
                      <figcaption className="type-mono-small mt-3 text-[#464645]/75">
                        01 / Featured campaign reel ({project.title})
                      </figcaption>
                    </figure>
                  </RevealBlock>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Architectural Footer Bar */}
      <section className="border-t border-[#464645]/15 bg-[#E9E2D9] text-[#464645]">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block py-14 transition-colors duration-300 hover:bg-[#464645] hover:text-[#F4EFE9] md:py-20"
        >
          <div className="container-digibird flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="type-mono-small text-[#464645]/75 transition-colors group-hover:text-[#F4EFE9]/75">
                / next project
              </p>
              <h2 className="type-carousel-title mt-2 uppercase">
                {nextProject.title}
              </h2>
              <p className="type-mono-caption mt-2 text-[#464645]/75 transition-colors group-hover:text-[#F4EFE9]/75">
                {nextProject.category} / {nextProject.tags.join(" · ")}
              </p>
            </div>

            <span className="inline-flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full border border-[#464645]/30 transition-all duration-300 group-hover:translate-x-1.5 group-hover:border-[#F4EFE9]/40">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>
        </Link>
      </section>

      <ContactSection />
    </>
  );
}

