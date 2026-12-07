"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_META } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import ShowreelModal from "@/components/ui/ShowreelModal";
import HeroShaderCanvas from "@/components/ui/HeroShaderCanvas";
import MaskedHeading from "@/components/ui/MaskedHeading";
import { mediaUrl } from "@/lib/media";

export default function HeroSection() {
  const [reelOpen, setReelOpen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Cinema aperture mask closing cleanly as visitor scrolls down into Client Logos
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const stageRadius = useTransform(scrollYProgress, [0, 0.75], [0, 28]);
  const stageClip = useTransform(
    scrollYProgress,
    [0, 0.95],
    ["inset(0% 0% 0% 0% round 0px)", "inset(5% 3.5% 10% 3.5% round 28px)"]
  );
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const scrollToMarquee = () => {
    const el = document.getElementById("clients");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        ref={heroRef}
        data-nav-theme="dark"
        className="relative bg-[#F4EFE9] text-[#F4EFE9]"
      >
        <motion.div
          style={
            reduced
              ? undefined
              : {
                  scale: stageScale,
                  borderRadius: stageRadius,
                  clipPath: stageClip,
                }
          }
          className="relative flex min-h-[600px] h-[100svh] max-h-[840px] w-full flex-col justify-between overflow-hidden bg-[#464645]"
        >
          {/* Interactive WebGL atmospheric studio stage */}
          <div className="pointer-events-none absolute inset-0">
            <HeroShaderCanvas
              imageSrc={mediaUrl("/posters/landing-hero.jpg")}
              videoSrc={mediaUrl("/videos/landing-hero.mp4")}
              alt="Digibird landing hero production video"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#3A3A39]/60 via-[#464645]/20 to-[#3A3A39]/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3A3A39]/55 via-transparent to-[#3A3A39]/30" />
          </div>

          {/* Top Bar */}
          <div className="container-digibird relative z-10 flex items-center justify-between pt-[104px] md:pt-[118px]">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="type-section-label text-[#F4EFE9]/85"
            >
              {SITE_META.tagline}
            </motion.p>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="hidden items-center gap-2 type-mono-small text-[#F4EFE9]/75 sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4EFE9]/85" />
              <span>STUDIO REEL · 2026</span>
            </motion.span>
          </div>

          {/* Bottom split with scroll-linked elevation */}
          <motion.div
            style={
              reduced
                ? undefined
                : {
                    y: textY,
                    opacity: textOpacity,
                  }
            }
            className="container-digibird relative z-10 pb-11 md:pb-14"
          >
            <div className="flex flex-col justify-between gap-8 border-t border-[#F4EFE9]/15 pt-8 md:flex-row md:items-end md:pt-10">
              <div className="w-full max-w-[780px] flex-1">
                <MaskedHeading
                  text="We help brands take off."
                  tag="h1"
                  mediaType="image"
                  src={mediaUrl("/images/service-design.webp")}
                  fillScale={1.25}
                  parallax={22}
                  drift={14}
                  hoverZoom={0.07}
                  brightness={1.85}
                  saturation={0.28}
                  tint="rgba(244, 239, 233, 0.72)"
                  outline
                  outlineColor="rgba(244, 239, 233, 0.88)"
                  outlineWidth={1.1}
                  spotlight
                  spotlightRadius={190}
                  reveal="rise"
                  trigger="mount"
                  duration={1.05}
                  stagger={0.09}
                  align="left"
                  weight={700}
                  tracking={-0.04}
                  lineHeight={0.96}
                  textScale={0.11}
                  minFontSize={40}
                  maxFontSize={96}
                  className="text-[#F4EFE9]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-start gap-3 md:pb-1"
              >
                <MagneticButton
                  onClick={() => setReelOpen(true)}
                  variant="cream"
                  className="min-h-[52px] px-7 shadow-[0_14px_34px_-12px_rgba(31,31,31,0.45)]"
                  ariaLabel="Watch our showreel"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#464645]/10 text-[9px] leading-none transition-transform duration-300 group-hover:scale-110"
                  >
                    ▶
                  </span>
                  <span>Watch our showreel</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={scrollToMarquee}
                  className="group/scroll inline-flex min-h-[44px] items-center gap-1.5 px-1 type-mono-small text-[#F4EFE9]/75 transition-colors hover:text-[#F4EFE9] cursor-pointer"
                >
                  <span>Scroll down</span>
                  <span className="inline-block transition-transform duration-300 group-hover/scroll:translate-y-0.5">
                    ↓
                  </span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <ShowreelModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  );
}
