"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/digibird";
import StageWebGLCanvas, {
  type StageTransitionMode,
} from "@/components/ui/StageWebGLCanvas";
import ProjectModal from "@/components/ui/ProjectModal";

const TOTAL_PROJECTS = FEATURED_PROJECTS.length;
const CYCLE_DURATION_MS = 4800;

export default function FeaturedProjectsCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hoverPip, setHoverPip] = useState(false);
  const [swipeDir, setSwipeDir] = useState<"next" | "prev" | null>(null);
  const [transitionMode, setTransitionMode] =
    useState<StageTransitionMode>("bottom-left");
  const [originCoords, setOriginCoords] = useState({ x: 0.14, y: 0.82 });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageGpuRef = useRef<HTMLDivElement | null>(null);
  const pipCardRef = useRef<HTMLButtonElement | null>(null);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipeDxRef = useRef(0);
  const swipeMovedRef = useRef(0);
  const swipeDirRef = useRef<"next" | "prev" | null>(null);
  const wheelCooldownRef = useRef(0);

  // Preload flagship visuals cleanly for instant GPU transitions
  const preloadSrcs = useMemo(
    () => FEATURED_PROJECTS.map((p) => p.image),
    []
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const triggerAdvance = useCallback(
    (targetIdx: number, mode: StageTransitionMode = "bottom-left") => {
      const normalized =
        ((targetIdx % TOTAL_PROJECTS) + TOTAL_PROJECTS) % TOTAL_PROJECTS;
      if (normalized === activeIdx) return;

      // Normalized coordinates of Bottom-Left card center for WebGL2 radial bloom
      if (
        mode === "bottom-left" &&
        sectionRef.current &&
        pipCardRef.current
      ) {
        const secRect = sectionRef.current.getBoundingClientRect();
        const pipRect = pipCardRef.current.getBoundingClientRect();
        setOriginCoords({
          x: Math.max(
            0.05,
            Math.min(
              0.95,
              (pipRect.left + pipRect.width / 2 - secRect.left) /
                Math.max(secRect.width, 1)
            )
          ),
          y: Math.max(
            0.05,
            Math.min(
              0.95,
              (pipRect.top + pipRect.height / 2 - secRect.top) /
                Math.max(secRect.height, 1)
            )
          ),
        });
      }

      setTransitionMode(mode);
      setActiveIdx(normalized);
    },
    [activeIdx]
  );

  // Zero-re-render drag left/right interaction tracking
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
    swipeDxRef.current = 0;
    swipeMovedRef.current = 0;
    if (stageGpuRef.current) {
      stageGpuRef.current.style.transition = "none";
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if synthetic
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeMovedRef.current = Math.max(
      swipeMovedRef.current,
      Math.hypot(dx, dy)
    );

    if (Math.abs(dx) > Math.abs(dy) * 0.75) {
      const clamped = Math.max(-130, Math.min(130, dx));
      swipeDxRef.current = clamped;

      if (stageGpuRef.current) {
        const shift = (clamped * 0.16).toFixed(1);
        const s = (1 - Math.min(0.02, Math.abs(clamped) * 0.00014)).toFixed(
          4
        );
        stageGpuRef.current.style.transform = `translate3d(${shift}px, 0px, 0px) scale(${s})`;
      }

      const nextDir =
        clamped < -24 ? "next" : clamped > 24 ? "prev" : null;
      if (nextDir !== swipeDirRef.current) {
        swipeDirRef.current = nextDir;
        setSwipeDir(nextDir);
      }
    }
  };

  const resetStageDragTransform = () => {
    if (stageGpuRef.current) {
      stageGpuRef.current.style.transition =
        "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)";
      stageGpuRef.current.style.transform =
        "translate3d(0px, 0px, 0px) scale(1)";
    }
    swipeDirRef.current = null;
    setSwipeDir(null);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const finalDx = e.clientX - swipeStartRef.current.x;
    const dx =
      Math.abs(swipeDxRef.current) > Math.abs(finalDx)
        ? swipeDxRef.current
        : finalDx;

    swipeStartRef.current = null;
    swipeDxRef.current = 0;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    resetStageDragTransform();

    if (dx < -40) {
      triggerAdvance((activeIdx + 1) % TOTAL_PROJECTS, "bottom-left");
    } else if (dx > 40) {
      triggerAdvance(
        (activeIdx - 1 + TOTAL_PROJECTS) % TOTAL_PROJECTS,
        "from-left"
      );
    }
  };

  // Trackpad two-finger horizontal gesture (deltaX) or Shift+Wheel
  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horiz =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;
    if (Math.abs(horiz) < 20) return;

    e.preventDefault();
    const now = performance.now();
    if (now - wheelCooldownRef.current < 850) return;
    wheelCooldownRef.current = now;

    if (horiz > 0) {
      triggerAdvance((activeIdx + 1) % TOTAL_PROJECTS, "bottom-left");
    } else {
      triggerAdvance(
        (activeIdx - 1 + TOTAL_PROJECTS) % TOTAL_PROJECTS,
        "from-left"
      );
    }
  };

  const isPlaying =
    !userPaused &&
    !hoverPip &&
    !selectedProject &&
    !reducedMotion &&
    swipeDir === null;

  const activeProject = FEATURED_PROJECTS[activeIdx];
  const nextIdx = (activeIdx + 1) % TOTAL_PROJECTS;
  const nextProject = FEATURED_PROJECTS[nextIdx];
  const queuedIdx = (activeIdx + 2) % TOTAL_PROJECTS;
  const queuedProject = FEATURED_PROJECTS[queuedIdx];

  // Auto-advance infinite loop: Bottom-Left work blooms into full screen every 4.8s
  useEffect(() => {
    if (!isPlaying) return;
    const morphTimeout = window.setTimeout(() => {
      triggerAdvance(nextIdx, "bottom-left");
    }, CYCLE_DURATION_MS);
    return () => window.clearTimeout(morphTimeout);
  }, [isPlaying, activeIdx, nextIdx, triggerAdvance]);

  const activeCounter = `${String(activeIdx + 1).padStart(2, "0")} / ${String(
    TOTAL_PROJECTS
  ).padStart(2, "0")}`;
  const nextCounter = String(nextIdx + 1).padStart(2, "0");

  return (
    <>
      <section
        ref={sectionRef}
        id="featured-projects"
        data-nav-theme="dark"
        className="relative flex min-h-[540px] h-[100svh] max-h-[860px] w-full flex-col justify-between overflow-hidden bg-[#1F1F1F] text-[#F4EFE9]"
      >
        {/* LAYER 1: Live Interactive WebGL2 Cinema Canvas (strictly flagship darkroom photography / video) */}
        <div
          data-cursor-mode={
            swipeDir === "next"
              ? "swipe-next"
              : swipeDir === "prev"
              ? "swipe-prev"
              : "stage"
          }
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          onWheel={handleStageWheel}
          onClick={() => {
            if (swipeMovedRef.current > 10) return;
            setSelectedProject(activeProject);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              triggerAdvance(
                (activeIdx - 1 + TOTAL_PROJECTS) % TOTAL_PROJECTS,
                "from-left"
              );
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              triggerAdvance(nextIdx, "bottom-left");
            } else if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedProject(activeProject);
            }
          }}
          aria-label={`${activeProject.title} exhibition frame — drag left or right to switch, click for case study`}
          className="absolute inset-0 z-10 touch-pan-y overflow-hidden bg-[#1F1F1F] cursor-grab active:cursor-grabbing focus:outline-none"
        >
          <div
            ref={stageGpuRef}
            className="h-full w-full will-change-transform"
          >
            <StageWebGLCanvas
              imageSrc={activeProject.image}
              videoSrc={activeProject.video}
              alt={`${activeProject.title} — ${activeProject.category}`}
              preloadSrcs={preloadSrcs}
              transitionMode={transitionMode}
              transitionOrigin={originCoords}
              isPlaying={isPlaying}
              muted={isMuted}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Feathered deep darkroom atmospheric scrims */}
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#161615]/70 via-transparent to-[#141413]/92" />
          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#141413]/45 via-transparent to-[#141413]/58" />

          {/* Architectural film gate registration ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[98px] left-8 z-20 hidden text-[11px] font-light text-[#F4EFE9]/30 lg:block"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[98px] right-8 z-20 hidden text-[11px] font-light text-[#F4EFE9]/30 lg:block"
          >
            +
          </span>
        </div>

        {/* LAYER 2: Top Minimal Editorial Index Bar (seamlessly framed beneath smoked glass navbar) */}
        <div className="container-digibird pointer-events-none relative z-40 pt-[90px] md:pt-[98px]">
          <div className="flex items-baseline justify-between gap-4">
            <div className="pointer-events-auto flex items-baseline gap-4">
              <span className="type-section-label text-[#F4EFE9]/90">
                02 / selected works
              </span>
              <span className="hidden type-mono-small text-[#F4EFE9]/55 sm:inline">
                {activeCounter}
              </span>
            </div>

            <Link
              href="/work"
              className="pointer-events-auto inline-flex min-h-[34px] items-center type-mono-small text-[#F4EFE9]/90 underline decoration-[#F4EFE9]/35 underline-offset-4 transition-opacity hover:opacity-75"
            >
              View archive →
            </Link>
          </div>
        </div>

        {/* LAYER 3: Bottom HUD — Edgeless Bottom-Left "Up Next" Preview + Bottom-Right Display Typography */}
        <div className="container-digibird pointer-events-none relative z-40 pb-5 md:pb-7">
          <div className="flex flex-col-reverse items-start justify-between gap-5 lg:flex-row lg:items-end">
            {/* BOTTOM-LEFT: Borderless Flagship Next Preview -> Expands across full canvas via WebGL2 radial wave */}
            <div className="pointer-events-auto w-[220px] sm:w-[250px] md:w-[270px]">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <span className="type-mono-small text-[10px] tracking-[0.12em] text-[#F4EFE9]/65">
                  UP NEXT — {nextCounter}
                </span>
                <span className="truncate font-medium uppercase tracking-[0.04em] text-[11px] text-[#F4EFE9]/95">
                  {nextProject.title}
                </span>
              </div>

              <div className="relative">
                {/* Quiet offset layered queue plate behind Bottom-Left preview */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1.5 right-2.5 left-2.5 aspect-[16/10] overflow-hidden rounded-[6px] bg-[#1C1C1B] opacity-55 shadow-lg"
                >
                  <img
                    src={queuedProject.image}
                    alt=""
                    className="h-full w-full object-cover opacity-40"
                  />
                </div>

                <button
                  ref={pipCardRef}
                  type="button"
                  data-cursor-mode="expand"
                  data-cursor-label="EXPAND ↗"
                  onMouseEnter={() => setHoverPip(true)}
                  onMouseLeave={() => setHoverPip(false)}
                  onClick={() => triggerAdvance(nextIdx, "bottom-left")}
                  aria-label={`Play ${nextProject.title} full screen next`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#222221] text-left shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4EFE9]"
                >
                  {nextProject.video ? (
                    <div className="relative flex h-full w-full items-center justify-center bg-[#1c1c1b]">
                      <img
                        src={nextProject.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-md"
                      />
                      <video
                        src={nextProject.video}
                        poster={nextProject.image}
                        crossOrigin="anonymous"
                        preload="metadata"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="relative z-10 h-[92%] w-auto max-w-full rounded-[4px] object-contain shadow-lg transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <img
                      src={nextProject.image}
                      alt={nextProject.title}
                      className={`h-full w-full object-cover transition-transform duration-[2400ms] ease-out ${
                        isPlaying
                          ? "scale-[1.06] group-hover:scale-[1.1]"
                          : "scale-100 group-hover:scale-[1.05]"
                      }`}
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-[#141413]/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Delicate continuous 4.8s countdown line triggering radial expansion */}
                  {!reducedMotion && (
                    <motion.span
                      key={`pip-timer-${activeIdx}-${isPlaying ? "run" : "stop"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPlaying ? 1 : 0 }}
                      transition={{
                        duration: isPlaying ? CYCLE_DURATION_MS / 1000 : 0.2,
                        ease: "linear",
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#F4EFE9]"
                    />
                  )}
                </button>
              </div>
            </div>

            {/* BOTTOM-RIGHT: Monumental Kinetic Display Typography & Clean Controls */}
            <div className="pointer-events-auto flex w-full flex-col items-start gap-3 lg:w-auto lg:items-end lg:text-right">
              <div>
                <p className="type-mono-caption tracking-[0.12em] text-[#F4EFE9]/75">
                  {activeProject.category} · {activeProject.tags.join(" · ")}
                </p>

                <div className="relative mt-1 flex min-h-[48px] items-center overflow-hidden lg:justify-end">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={`hero-title-${activeProject.id}`}
                      initial={
                        reducedMotion ? { opacity: 1 } : { opacity: 0, y: "90%" }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: "-90%" }
                      }
                      transition={{
                        duration: reducedMotion ? 0 : 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-medium uppercase leading-[0.88] tracking-[-0.045em] text-[clamp(2.65rem,5.2vw,4.9rem)] text-[#F4EFE9]"
                    >
                      {activeProject.title}
                    </motion.h2>
                  </AnimatePresence>
                </div>

                <p className="type-mono-small mt-1.5 text-[#F4EFE9]/70">
                  {activeProject.galleryCaption}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-[#F4EFE9]/15 pt-3 lg:justify-end">
                {/* Editorial Index Switcher */}
                <div className="flex items-center gap-3">
                  {FEATURED_PROJECTS.map((proj, idx) => {
                    const isCur = idx === activeIdx;
                    return (
                      <button
                        key={`num-${proj.id}`}
                        type="button"
                        onClick={() =>
                          triggerAdvance(
                            idx,
                            idx === nextIdx ? "bottom-left" : "from-left"
                          )
                        }
                        aria-label={`Switch to ${proj.title}`}
                        className={`relative pb-1 type-mono-small tabular-nums transition-opacity duration-200 cursor-pointer ${
                          isCur
                            ? "text-[#F4EFE9] opacity-100"
                            : "text-[#F4EFE9]/40 hover:text-[#F4EFE9]/85"
                        }`}
                      >
                        <span>0{idx + 1}</span>
                        {isCur && (
                          <motion.span
                            layoutId="active-work-bar"
                            className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#F4EFE9]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-[#F4EFE9]/25 sm:inline-block"
                />

                <div className="flex items-center gap-3.5 type-mono-small text-[11px] tracking-[0.08em] uppercase text-[#F4EFE9]/75">
                  <button
                    type="button"
                    onClick={() =>
                      triggerAdvance(
                        (activeIdx - 1 + TOTAL_PROJECTS) % TOTAL_PROJECTS,
                        "from-left"
                      )
                    }
                    className="transition-colors hover:text-[#F4EFE9] cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    className="transition-colors hover:text-[#F4EFE9] cursor-pointer"
                  >
                    {userPaused ? "Play" : "Pause"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4EFE9] cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Sound</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#53A2C7]" />
                        <span className="text-[#F4EFE9]">Sound On</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerAdvance(nextIdx, "bottom-left")}
                    className="transition-colors hover:text-[#F4EFE9] cursor-pointer"
                  >
                    Next →
                  </button>
                </div>

                <button
                  type="button"
                  data-cursor-cta="true"
                  onClick={() => setSelectedProject(activeProject)}
                  className="inline-flex min-h-[38px] items-center rounded-full bg-[#F4EFE9] px-5 py-1.5 type-mono-small text-[#464645] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#E9E2D9] cursor-pointer"
                >
                  Case study ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
