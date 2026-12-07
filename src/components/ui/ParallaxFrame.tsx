"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Locomotive-style subtle inner-frame scroll parallax inside a clipped media card.
 */
export default function ParallaxFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
      <motion.div
        style={{ y: reduced ? "0%" : y }}
        className="h-full w-full scale-[1.1]"
      >
        <img src={src} alt={alt} className={`h-full w-full object-cover ${imgClassName}`} />
      </motion.div>
    </div>
  );
}

