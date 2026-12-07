"use client";

import { useEffect, useRef, useState } from "react";

interface TrailNode {
  x: number;
  y: number;
}

interface ClickRipple {
  x: number;
  y: number;
  start: number;
  darkInk: boolean;
}

type CursorMode =
  | ""
  | "stage"
  | "swipe-next"
  | "swipe-prev"
  | "expand"
  | "view"
  | "play";

const TRAIL_COUNT = 28;

function detectElementIsLightBg(startEl: Element | null): boolean {
  let node: Element | null = startEl;
  let steps = 0;

  while (node && steps < 16) {
    if (node instanceof HTMLElement) {
      if (node.dataset.cursorTheme === "dark") return false;
      if (node.dataset.cursorTheme === "light") return true;

      const style = window.getComputedStyle(node);
      const bg = style.backgroundColor;
      const match = bg.match(
        /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/
      );
      if (match) {
        const r = Number(match[1]);
        const g = Number(match[2]);
        const b = Number(match[3]);
        const a = match[4] !== undefined ? Number(match[4]) : 1;
        if (a > 0.35) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          return lum > 135;
        }
      }
      if (node.dataset.navTheme === "dark") return false;
      if (node.dataset.navTheme === "light") return true;
    }
    node = node.parentElement;
    steps++;
  }

  return true;
}

function resolveModeLabel(mode: CursorMode, customLabel?: string): string {
  if (customLabel) return customLabel;
  switch (mode) {
    case "swipe-next":
      return "NEXT →";
    case "swipe-prev":
      return "← PREV";
    case "stage":
      return "DRAG";
    case "expand":
      return "EXPAND ↗";
    case "view":
      return "VIEW ↗";
    case "play":
      return "PLAY ▶";
    default:
      return "";
  }
}

export default function DigibirdCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateSupport = () => {
      setEnabled(mqPointer.matches && !mqMotion.matches);
    };

    updateSupport();
    mqPointer.addEventListener("change", updateSupport);
    mqMotion.addEventListener("change", updateSupport);
    return () => {
      mqPointer.removeEventListener("change", updateSupport);
      mqMotion.removeEventListener("change", updateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("digibird-cursor-active");
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const state = {
      visible: false,
      inTextInput: false,
      isInteractive: false,
      stageMode: "" as CursorMode,
      customLabel: "",
      darkInk: true, // true => Ink #1F1F1F on Cream; false => Cream #F4EFE9 on Dark
      inkBlend: 1,
      mouseX: -120,
      mouseY: -120,
      hoverMorph: 0,
      badgeMorph: 0,
      ringRadius: 4,
      pressSpring: 0,
      isPressed: false,
      lastProbeTime: 0,
      lastProbeX: -120,
      lastProbeY: -120,
      clearedOnce: false,
    };

    const trail: TrailNode[] = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -120,
      y: -120,
    }));
    const ripples: ClickRipple[] = [];

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const activateCursorClass = () => {
      if (!document.documentElement.classList.contains("digibird-cursor-active")) {
        document.documentElement.classList.add("digibird-cursor-active");
      }
    };

    const deactivateCursorClass = () => {
      document.documentElement.classList.remove("digibird-cursor-active");
    };

    const probeUnderCursor = (x: number, y: number, force = false) => {
      if (x < 0 || y < 0) return;
      const now = performance.now();
      const dist = Math.hypot(x - state.lastProbeX, y - state.lastProbeY);
      if (!force && now - state.lastProbeTime < 45 && dist < 10) return;

      state.lastProbeTime = now;
      state.lastProbeX = x;
      state.lastProbeY = y;

      const hit = document.elementFromPoint(x, y);
      if (!hit) return;

      const textTarget = hit.closest(
        'input, textarea, select, [contenteditable="true"], video[controls]'
      );
      state.inTextInput = Boolean(textTarget);

      const modeTarget = hit.closest("[data-cursor-mode]") as HTMLElement | null;
      state.stageMode = (modeTarget?.dataset.cursorMode ?? "") as CursorMode;
      state.customLabel = modeTarget?.dataset.cursorLabel ?? "";

      const interactiveTarget = hit.closest(
        'a, button, [role="button"], label, [data-cursor-cta="true"]'
      );
      state.isInteractive =
        Boolean(interactiveTarget) && !modeTarget?.isSameNode(interactiveTarget);

      state.darkInk = detectElementIsLightBg(hit);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        state.visible = false;
        deactivateCursorClass();
        return;
      }

      activateCursorClass();
      const x = e.clientX;
      const y = e.clientY;

      if (!state.visible) {
        state.visible = true;
        trail.forEach((n) => {
          n.x = x;
          n.y = y;
        });
      }

      state.mouseX = x;
      state.mouseY = y;
      state.clearedOnce = false;

      probeUnderCursor(x, y);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      activateCursorClass();
      state.isPressed = true;
      state.pressSpring = 1;
      probeUnderCursor(e.clientX, e.clientY, true);

      if (!state.inTextInput) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          start: performance.now(),
          darkInk: state.darkInk,
        });
        if (ripples.length > 4) ripples.shift();
      }
    };

    const onPointerUp = () => {
      state.isPressed = false;
    };

    const onScroll = () => {
      if (!state.visible) return;
      probeUnderCursor(state.mouseX, state.mouseY);
    };

    const onPointerLeaveWindow = () => {
      state.visible = false;
      state.isPressed = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);
    window.addEventListener("blur", onPointerLeaveWindow);

    let rafId = 0;
    let lastTick = performance.now();

    const render = (now: number) => {
      const dt = Math.min(32, Math.max(4, now - lastTick));
      lastTick = now;
      const dtScale = dt / 16.6667;

      if (!state.visible && ripples.length === 0) {
        if (!state.clearedOnce) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          state.clearedOnce = true;
        }
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (state.visible && !state.inTextInput) {
        // Smooth contrast blend: Ink #1F1F1F <-> Cream #F4EFE9
        state.inkBlend +=
          ((state.darkInk ? 1 : 0) - state.inkBlend) * Math.min(1, 0.16 * dtScale);
        const r = Math.round(244 + (31 - 244) * state.inkBlend);
        const g = Math.round(239 + (31 - 239) * state.inkBlend);
        const b = Math.round(233 + (31 - 233) * state.inkBlend);

        // Inverse hairline contrast rim for photo/video legibility
        const ir = Math.round(31 + (244 - 31) * state.inkBlend);
        const ig = Math.round(31 + (239 - 31) * state.inkBlend);
        const ib = Math.round(31 + (233 - 31) * state.inkBlend);

        const inkCss = (a: number) => `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
        const rimCss = (a: number) =>
          `rgba(${ir}, ${ig}, ${ib}, ${a.toFixed(3)})`;

        // 1. Silky fluid spring spine attached right to cursor tip
        trail[0].x += (state.mouseX - trail[0].x) * Math.min(1, 0.88 * dtScale);
        trail[0].y += (state.mouseY - trail[0].y) * Math.min(1, 0.88 * dtScale);
        for (let i = 1; i < TRAIL_COUNT; i++) {
          const follow = i < 6 ? 0.56 : 0.44;
          trail[i].x +=
            (trail[i - 1].x - trail[i].x) * Math.min(1, follow * dtScale);
          trail[i].y +=
            (trail[i - 1].y - trail[i].y) * Math.min(1, follow * dtScale);
        }

        // Measure tail spread so the line vanishes cleanly when cursor stops
        let pathLen = 0;
        for (let i = 0; i < 6; i++) {
          pathLen += Math.hypot(
            trail[i].x - trail[i + 1].x,
            trail[i].y - trail[i + 1].y
          );
        }
        const tailSpan = Math.hypot(
          trail[0].x - trail[TRAIL_COUNT - 1].x,
          trail[0].y - trail[TRAIL_COUNT - 1].y
        );
        const ribbonVis = Math.min(1, Math.max(tailSpan, pathLen) / 14);

        // 2. Continuous C1 quadratic Bezier tapered silk trailing line
        if (ribbonVis > 0.03) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          let prevMidX = trail[0].x;
          let prevMidY = trail[0].y;

          for (let i = 1; i < TRAIL_COUNT - 1; i++) {
            const pCur = trail[i];
            const pNext = trail[i + 1];
            const nextMidX = (pCur.x + pNext.x) * 0.5;
            const nextMidY = (pCur.y + pNext.y) * 0.5;
            const t = 1 - i / (TRAIL_COUNT - 1);

            const width = Math.max(0.35, Math.pow(t, 1.15) * 2.4);
            const alpha = Math.pow(t, 1.45) * 0.68 * ribbonVis;

            ctx.beginPath();
            ctx.moveTo(prevMidX, prevMidY);
            ctx.quadraticCurveTo(pCur.x, pCur.y, nextMidX, nextMidY);
            ctx.strokeStyle = inkCss(alpha);
            ctx.lineWidth = width;
            ctx.stroke();

            prevMidX = nextMidX;
            prevMidY = nextMidY;
          }
        }

        // 3. Minimal editorial hover state (quiet single ring / pill badge, zero HUD clutter)
        const hasBadgeMode =
          state.stageMode === "expand" ||
          state.stageMode === "view" ||
          state.stageMode === "play" ||
          Boolean(state.customLabel);
        const hasStageMode =
          state.stageMode === "stage" ||
          state.stageMode === "swipe-next" ||
          state.stageMode === "swipe-prev";

        const isBadge = hasBadgeMode || hasStageMode;
        const targetHover = state.isInteractive || isBadge ? 1 : 0;

        state.hoverMorph +=
          (targetHover - state.hoverMorph) * Math.min(1, 0.18 * dtScale);
        state.badgeMorph +=
          ((isBadge ? 1 : 0) - state.badgeMorph) * Math.min(1, 0.16 * dtScale);
        state.pressSpring +=
          ((state.isPressed ? 1 : 0) - state.pressSpring) *
          Math.min(1, 0.28 * dtScale);

        let targetR = 4.2;
        if (isBadge) targetR = 26;
        else if (state.isInteractive) targetR = 14.5;
        if (state.isPressed) targetR *= 0.86;
        state.ringRadius +=
          (targetR - state.ringRadius) * Math.min(1, 0.2 * dtScale);

        ctx.save();
        ctx.translate(state.mouseX, state.mouseY);

        // Clean single hairline halo on interactive links/buttons or sleek circle badge on galleries
        if (state.hoverMorph > 0.05) {
          const safeRingRadius = Math.max(0.5, state.ringRadius);
          ctx.beginPath();
          ctx.arc(0, 0, safeRingRadius, 0, Math.PI * 2);

          if (state.badgeMorph > 0.05) {
            ctx.fillStyle = rimCss(
              (hasStageMode ? 0.54 : 0.86) * state.badgeMorph
            );
            ctx.fill();
          }

          ctx.strokeStyle = inkCss(0.46 * state.hoverMorph);
          ctx.lineWidth = 1;
          ctx.stroke();

          if (state.badgeMorph > 0.32) {
            const label = resolveModeLabel(state.stageMode, state.customLabel);
            if (label) {
              const alpha = ((state.badgeMorph - 0.32) / 0.68) * 0.94;
              ctx.font = '500 9.5px "Chivo Mono", ui-monospace, monospace';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillStyle = inkCss(alpha);
              ctx.fillText(label, 0, 0.5);
            }
          }
        }

        // Precision 0ms center dot (fades gracefully when center text badge is open)
        const dotAlpha = Math.max(0, 1 - state.badgeMorph * 1.4) * 0.96;
        if (dotAlpha > 0.03) {
          const dotR = Math.max(
            2.2,
            (3.4 - state.hoverMorph * 0.4) * (1 - state.pressSpring * 0.2)
          );
          ctx.beginPath();
          ctx.arc(0, 0, dotR, 0, Math.PI * 2);
          ctx.fillStyle = inkCss(dotAlpha);
          ctx.fill();
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = rimCss(0.32 * dotAlpha);
          ctx.stroke();
        }

        ctx.restore();
      }

      // 4. Quiet single organic click ripple
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const progress = Math.max(0, (now - rp.start) / 440);
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - progress, 3);
        const col = rp.darkInk ? "31, 31, 31" : "244, 239, 233";
        const rippleR = Math.max(0.5, 4 + eased * 24);

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rippleR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${col}, ${((1 - eased) * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      deactivateCursorClass();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
      window.removeEventListener("blur", onPointerLeaveWindow);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}
