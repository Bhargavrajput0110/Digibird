"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { mediaUrl } from "@/lib/media";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

interface ReelScene {
  id: string;
  title: string;
  caption: string;
  image: string;
  video?: string;
  durationMs: number;
}

const REEL_SCENES: ReelScene[] = [
  {
    id: "01",
    title: "STOGUS COFFEE — Pour & Craft Reels",
    caption: "F&B · Espresso Rituals · Visual Storytelling",
    image: mediaUrl("/posters/stogus-coffee.jpg"),
    video: mediaUrl("/videos/stogus-coffee.mp4"),
    durationMs: 7500,
  },
  {
    id: "02",
    title: "SPYRAN MASALA — FMCG & Culinary Films",
    caption: "FMCG · Heritage Storytelling · Packaging",
    image: mediaUrl("/posters/spyran-masala.jpg"),
    video: mediaUrl("/videos/spyran-masala.mp4"),
    durationMs: 7500,
  },
  {
    id: "03",
    title: "RAAMAH GROUP — Skyline & Site Reels",
    caption: "Real Estate · Architectural Walkthroughs",
    image: mediaUrl("/posters/raamah-group.jpg"),
    video: mediaUrl("/videos/raamah-group.mp4"),
    durationMs: 7500,
  },
  {
    id: "04",
    title: "BASALT PARADISE — Resort & Hospitality",
    caption: "Hospitality · Twilight Mood · Booking Campaigns",
    image: mediaUrl("/posters/basalt-paradise.jpg"),
    video: mediaUrl("/videos/basalt-paradise.mp4"),
    durationMs: 7500,
  },
  {
    id: "05",
    title: "ANMOL CONSTRUCTION — Structural Stories",
    caption: "Construction & Engineering · Site Reels",
    image: mediaUrl("/posters/anmol-construction.jpg"),
    video: mediaUrl("/videos/anmol-construction.mp4"),
    durationMs: 7500,
  },
  {
    id: "06",
    title: "CREDAI VADODARA NAVRATRI — Live Events",
    caption: "Events · Aerial Drone & Crowd Energy",
    image: mediaUrl("/posters/credai-navratri.jpg"),
    video: mediaUrl("/videos/credai-navratri.mp4"),
    durationMs: 7500,
  },
];

export default function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = muted;
    if (playing) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [playing, muted, sceneIndex, open]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((prev) => !prev);
      }
      if (e.key === "ArrowRight") {
        setSceneIndex((prev) => (prev + 1) % REEL_SCENES.length);
      }
      if (e.key === "ArrowLeft") {
        setSceneIndex((prev) => (prev - 1 + REEL_SCENES.length) % REEL_SCENES.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, REEL_SCENES[sceneIndex].durationMs);
    return () => clearInterval(timer);
  }, [open, playing, sceneIndex]);

  const current = REEL_SCENES[sceneIndex];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Digibird.in Agency Showreel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1F1F]/92 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="relative max-h-[92vh] w-full max-w-[1160px] overflow-y-auto overscroll-contain rounded-[18px] border border-[#F4EFE9]/20 bg-[#3A3A39] text-[#F4EFE9] shadow-2xl"
          >
            {/* Top Cinema Bar */}
            <div className="flex items-center justify-between border-b border-[#F4EFE9]/15 px-5 py-4 md:px-7">
              <div className="flex items-center gap-3">
                <span className="inline-block h-2 w-2 rounded-full bg-[#F4EFE9]" />
                <span className="type-mono-small text-[#F4EFE9]/85">
                  DIGIBIRD.IN / 2026 SHOWREEL
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F4EFE9]/40 text-[#F4EFE9] transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 16:9 Cinema Stage */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#464645]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {current.video ? (
                    <div className="relative flex h-full w-full items-center justify-center bg-[#181817]">
                      <img
                        src={current.image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                      />
                      <video
                        ref={videoRef}
                        src={current.video}
                        poster={current.image}
                        crossOrigin="anonymous"
                        preload="auto"
                        autoPlay
                        muted={muted}
                        loop
                        playsInline
                        className="relative z-10 h-[92%] w-auto max-w-full rounded-[10px] object-contain shadow-2xl ring-1 ring-[#F4EFE9]/15"
                      />
                    </div>
                  ) : (
                    <img
                      src={current.image}
                      alt={current.title}
                      className={`h-full w-full object-cover ${playing ? "loop-clip-motion" : ""
                        }`}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/80 via-transparent to-[#1F1F1F]/25" />
                </motion.div>
              </AnimatePresence>

              {/* Subtle Editorial Frame Guides */}
              <div className="pointer-events-none absolute inset-4 rounded-[12px] border border-[#F4EFE9]/15 md:inset-6" />

              {/* Bottom Scene Metadata + Controls */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 md:flex-row md:items-end md:p-10">
                <div>
                  <span className="type-mono-small text-[#F4EFE9]/75">
                    {current.id} / 0{REEL_SCENES.length}
                  </span>
                  <h3 className="type-service mt-1 text-[#F4EFE9]">
                    {current.title}
                  </h3>
                  <p className="type-mono-small mt-1 text-[#F4EFE9]/85">
                    {current.caption}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute showreel" : "Mute showreel"}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4EFE9]/40 bg-[#464645]/80 px-4 type-mono-small text-[#F4EFE9] backdrop-blur-sm transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
                  >
                    {muted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#53A2C7]" />
                        <span>Sound On</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause reel" : "Play reel"}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4EFE9]/40 bg-[#464645]/80 px-5 type-mono-small text-[#F4EFE9] backdrop-blur-sm transition-colors hover:bg-[#F4EFE9] hover:text-[#464645] cursor-pointer"
                  >
                    {playing ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <MagneticButton
                    href="/contact"
                    onClick={onClose}
                    variant="cream"
                    className="min-h-[44px] px-5"
                  >
                    Book a shoot →
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Scene Chapter Scrubber */}
            <div className="grid grid-cols-3 border-t border-[#F4EFE9]/15 bg-[#464645] sm:grid-cols-6">
              {REEL_SCENES.map((scene, idx) => {
                const isActive = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className={`relative flex min-h-[56px] flex-col items-start justify-center border-r border-[#F4EFE9]/15 px-3 py-2 text-left transition-colors last:border-r-0 cursor-pointer md:px-5 ${isActive ? "bg-[#3A3A39]" : "hover:bg-[#3A3A39]/50"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`prog-${scene.id}-${playing}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: playing ? 1 : 0.45 }}
                        transition={{
                          duration: playing ? scene.durationMs / 1000 : 0.3,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="absolute top-0 right-0 left-0 h-[2px] bg-[#F4EFE9]"
                      />
                    )}
                    <span className="type-mono-small text-[#F4EFE9]/75">
                      {scene.id}
                    </span>
                    <span className="hidden truncate type-mono-small text-[#F4EFE9] sm:block">
                      {scene.title.split(" — ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

