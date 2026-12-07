"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

interface RevealTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Editorial masked reveal that slides typography cleanly out of its baseline.
 * Observes the un-transformed outer clip container so Chromium IntersectionObserver
 * never misses an element translated inside overflow-hidden.
 */
export function RevealMask({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(wrapperRef, { once: true, amount: "some" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (inView) {
      setVisible(true);
      return;
    }

    // Immediate check in case element is already in viewport on mount/route change
    const node = wrapperRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
    }
  }, [inView]);

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0.01 }}
        animate={visible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.01 }}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 20,
}: RevealTextProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(wrapperRef, { once: true, amount: "some" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (inView) {
      setVisible(true);
      return;
    }

    const node = wrapperRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
    }
  }, [inView]);

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={{ opacity: 0.01, y }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0.01, y }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
