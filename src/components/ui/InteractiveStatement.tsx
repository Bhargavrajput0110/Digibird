"use client";

import { useMemo, useState } from "react";

interface InteractiveStatementProps {
  lead: string;
  faded?: string;
  brandPhrases?: string[];
  accentPhrases?: string[];
  theme?: "light" | "dark";
  className?: string;
}

interface Token {
  text: string;
  trailingPunct?: string;
  isWord: boolean;
  isBrand: boolean;
  isAccent: boolean;
  isPhrase: boolean;
  wordIdx: number;
  isFaded: boolean;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenizeWords(
  text: string,
  startIdx: number,
  isFaded: boolean
): { tokens: Token[]; nextIdx: number } {
  const parts = text.split(/(\s+)/);
  const tokens: Token[] = [];
  let idx = startIdx;

  for (const part of parts) {
    if (!part) continue;
    const isWord = /\S/.test(part);
    tokens.push({
      text: part,
      isWord,
      isBrand: false,
      isAccent: false,
      isPhrase: false,
      wordIdx: isWord ? idx++ : -1,
      isFaded,
    });
  }

  return { tokens, nextIdx: idx };
}

function tokenizeSegment(
  text: string,
  startIdx: number,
  isFaded: boolean,
  brandPhrases: string[],
  accentPhrases: string[]
): { tokens: Token[]; nextIdx: number } {
  const brandLookup = new Set(
    brandPhrases.map((p) => p.trim().toLowerCase()).filter(Boolean)
  );
  const combined = [...brandPhrases, ...accentPhrases]
    .map((p) => p.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  // Deduplicate case-insensitively while preserving longest match order
  const uniquePhrases: string[] = [];
  const seen = new Set<string>();
  for (const item of combined) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniquePhrases.push(item);
    }
  }

  if (uniquePhrases.length === 0) {
    return tokenizeWords(text, startIdx, isFaded);
  }

  const pattern = new RegExp(
    `(?:(?<=^|\\s|[("']))(${uniquePhrases
      .map(escapeRegExp)
      .join("|")})([.,;:!?]*)?(?=$|\\s|[)"'])`,
    "gi"
  );

  const tokens: Token[] = [];
  let lastIndex = 0;
  let idx = startIdx;

  for (const match of text.matchAll(pattern)) {
    const matchIndex = match.index ?? 0;
    const phrase = match[1];
    const trailingPunct = match[2] || "";
    const isBrand = brandLookup.has(phrase.toLowerCase());

    if (matchIndex > lastIndex) {
      const prefix = text.slice(lastIndex, matchIndex);
      const parsed = tokenizeWords(prefix, idx, isFaded);
      tokens.push(...parsed.tokens);
      idx = parsed.nextIdx;
    }

    tokens.push({
      text: phrase,
      trailingPunct: trailingPunct || undefined,
      isWord: true,
      isBrand,
      isAccent: !isBrand,
      isPhrase: /\s/.test(phrase),
      wordIdx: idx++,
      isFaded,
    });

    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < text.length) {
    const rest = text.slice(lastIndex);
    const parsed = tokenizeWords(rest, idx, isFaded);
    tokens.push(...parsed.tokens);
    idx = parsed.nextIdx;
  }

  return { tokens, nextIdx: idx };
}

/**
 * Interactive editorial statement block:
 * - Signature `brandPhrases` (e.g. "Digibird.in") always stand out in `#53A2C7`.
 * - Key `accentPhrases` anchor at rest in warm Sand/Ink pills and separate cleanly
 *   on hover while non-hovered words recede via pure compositor transforms/opacity.
 */
export default function InteractiveStatement({
  lead,
  faded = "",
  brandPhrases = [],
  accentPhrases = [],
  theme = "light",
  className = "",
}: InteractiveStatementProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const tokens = useMemo(() => {
    const first = tokenizeSegment(lead, 0, false, brandPhrases, accentPhrases);
    const second = faded
      ? tokenizeSegment(
          faded,
          first.nextIdx,
          true,
          brandPhrases,
          accentPhrases
        )
      : { tokens: [], nextIdx: first.nextIdx };
    return [...first.tokens, ...second.tokens];
  }, [lead, faded, brandPhrases, accentPhrases]);

  const hasHover = hoveredIdx !== null;
  const hoveredIsFeatured = useMemo(
    () =>
      hoveredIdx !== null &&
      tokens.some(
        (t) => t.wordIdx === hoveredIdx && (t.isBrand || t.isAccent)
      ),
    [hoveredIdx, tokens]
  );
  const isLightSurface = theme === "light";

  return (
    <p
      onPointerLeave={() => setHoveredIdx(null)}
      className={`type-statement select-text ${
        isLightSurface ? "text-[#464645]" : "text-[#F4EFE9]/90"
      } ${className}`}
    >
      {tokens.map((tok, i) => {
        if (!tok.isWord) {
          return <span key={`ws-${i}`}>{tok.text}</span>;
        }

        const idx = tok.wordIdx;
        const dist = hoveredIdx === null ? Infinity : Math.abs(idx - hoveredIdx);
        const isHovered = dist === 0;
        const isFeatured = tok.isBrand || tok.isAccent;

        const nearPush = hoveredIsFeatured || isFeatured ? 11 : 8.5;
        const farPush = hoveredIsFeatured || isFeatured ? 4.5 : 3.5;

        let translateX = 0;
        let translateY = 0;
        let scale = 1;

        if (hasHover && hoveredIdx !== null) {
          if (isHovered) {
            translateY = isFeatured ? -5 : -3.5;
            scale = tok.isBrand ? 1.075 : tok.isAccent ? 1.065 : 1.045;
          } else if (dist === 1) {
            translateX = idx < hoveredIdx ? -nearPush : nearPush;
          } else if (dist === 2) {
            translateX = idx < hoveredIdx ? -farPush : farPush;
          }
        }

        // Opacity curve: all featured tokens step back calmly when unrelated words hover
        let opacity = isFeatured ? 1 : tok.isFaded ? 0.72 : 1;
        if (hasHover) {
          if (isHovered) opacity = 1;
          else if (isFeatured && hoveredIsFeatured) opacity = 0.56;
          else if (dist === 1) opacity = isFeatured ? 0.68 : 0.52;
          else if (dist === 2) opacity = isFeatured ? 0.52 : 0.34;
          else opacity = isFeatured ? 0.42 : hoveredIsFeatured ? 0.2 : 0.24;
        }

        const pillActive = isHovered;

        const cursorTheme = pillActive
          ? tok.isBrand
            ? "dark"
            : isLightSurface
            ? "dark"
            : "light"
          : undefined;

        const wordSpan = (
          <span
            key={`wd-${idx}`}
            data-cursor-theme={cursorTheme}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setHoveredIdx(idx);
              }
            }}
            style={{
              transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
              opacity,
            }}
            className={`relative inline-block px-[0.14em] -mx-[0.14em] will-change-transform transition-[transform,opacity,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
              tok.isPhrase ? "whitespace-nowrap" : ""
            } ${
              pillActive
                ? tok.isBrand
                  ? "z-20 text-white"
                  : isLightSurface
                  ? "z-20 text-[#F4EFE9]"
                  : "z-20 text-[#1F1F1F]"
                : isFeatured
                ? isLightSurface
                  ? "z-10 text-[#1F1F1F]"
                  : "z-10 text-[#F4EFE9]"
                : "z-0"
            }`}
          >
            {/* Backing highlight pill: Digibird.in turns #53A2C7 with white text only on hover */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-[0.02em] -inset-y-[0.02em] -z-10 rounded-[7px] transition-[opacity,transform,background-color,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                pillActive
                  ? tok.isBrand
                    ? "scale-100 opacity-100 bg-[#53A2C7] border border-[#53A2C7] shadow-[0_18px_36px_-8px_rgba(83,162,199,0.7)]"
                    : isLightSurface
                    ? "scale-100 opacity-100 bg-[#1F1F1F] border border-[#1F1F1F] shadow-[0_14px_30px_-10px_rgba(31,31,31,0.52)]"
                    : "scale-100 opacity-100 bg-[#F4EFE9] border border-[#F4EFE9] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.58)]"
                  : isFeatured
                  ? isLightSurface
                    ? "scale-100 opacity-100 bg-[#E9E2D9] border border-[#464645]/20 shadow-[0_2px_10px_-6px_rgba(31,31,31,0.2)]"
                    : "scale-100 opacity-100 bg-[#3A3A39] border border-[#F4EFE9]/25"
                  : "scale-90 opacity-0 bg-[#1F1F1F] border border-transparent"
              }`}
            />

            {/* Delicate architectural baseline rule under featured callouts */}
            {isFeatured && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-[0.14em] bottom-[0.04em] left-[0.14em] h-[1.5px] rounded-full transition-opacity duration-250 ${
                  pillActive
                    ? tok.isBrand
                      ? "bg-white/60 opacity-100"
                      : isLightSurface
                      ? "bg-[#F4EFE9]/60 opacity-100"
                      : "bg-[#1F1F1F]/60 opacity-100"
                    : tok.isBrand
                    ? "bg-[#53A2C7]/75 opacity-100"
                    : isLightSurface
                    ? "bg-[#464645]/45 opacity-100"
                    : "bg-[#F4EFE9]/50 opacity-100"
                }`}
              />
            )}

            {tok.text}
          </span>
        );

        if (tok.trailingPunct) {
          return (
            <span
              key={`grp-${idx}`}
              className="inline-block whitespace-nowrap"
            >
              {wordSpan}
              <span
                style={{
                  transform: `translate3d(${
                    pillActive ? 4.5 : translateX
                  }px, 0, 0)`,
                  opacity: pillActive ? 0.55 : opacity,
                }}
                className="inline-block transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
              >
                {tok.trailingPunct}
              </span>
            </span>
          );
        }

        return wordSpan;
      })}
    </p>
  );
}
