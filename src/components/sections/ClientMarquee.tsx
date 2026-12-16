"use client";

import { useState } from "react";
import { mediaUrl } from "@/lib/media";
import MaskedHeading from "@/components/ui/MaskedHeading";

interface ClientLogoEntry {
  name: string;
  src: string;
  width: number;
  height: number;
  sector: string;
}

const CLIENT_LOGOS: ClientLogoEntry[] = [
  { name: "Anmol Construction", src: "/logos/anmol-construction.png", width: 756, height: 252, sector: "CONSTRUCTION" },
  { name: "An Uneven Product", src: "/logos/an-uneven-product.png", width: 756, height: 252, sector: "INFRASTRUCTURE" },
  { name: "Raamah Group", src: "/logos/raamah-group.png", width: 756, height: 252, sector: "REAL ESTATE" },
  { name: "Ananta Businesscorp", src: "/logos/ananta-businesscorp.png", width: 756, height: 252, sector: "REAL ESTATE" },
  { name: "Spyran Masala", src: "/logos/spyran-masala.png", width: 756, height: 252, sector: "FMCG" },
  { name: "Stogus Coffee", src: "/logos/stogus-coffee.png", width: 756, height: 252, sector: "F&B" },
  { name: "Basalt Paradise", src: "/logos/basalt-paradise.png", width: 756, height: 252, sector: "HOSPITALITY" },
  { name: "Lakshmi Vilas Palace", src: "/logos/lakshmi-vilas-palace.png", width: 756, height: 252, sector: "HERITAGE & EVENTS" },
  { name: "Caravan Serai", src: "/logos/caravan-serai.png", width: 756, height: 252, sector: "HOSPITALITY" },
  { name: "Parth Institute", src: "/logos/parth-institute.png", width: 756, height: 252, sector: "EDUCATION" },
  { name: "Parth School Junior", src: "/logos/parth-school-junior.png", width: 756, height: 252, sector: "EDUCATION" },
  { name: "Aesthetique", src: "/logos/aesthetique.png", width: 756, height: 252, sector: "HEALTHCARE" },
  { name: "CREDAI Vadodara Navratri", src: "/logos/credai-vadodara-navratri.png", width: 756, height: 252, sector: "EVENTS" },
  { name: "MG Vadodara International Marathon", src: "/logos/mg-vadodara-marathon.png", width: 756, height: 252, sector: "EVENTS" },
  { name: "Kolonagar Retro Cafe", src: "/logos/kolonagar-retro-cafe.png", width: 756, height: 252, sector: "F&B" },
  { name: "William John's Pizza", src: "/logos/william-johns-pizza.png", width: 756, height: 252, sector: "F&B" },
  { name: "Taste of Vadodara", src: "/logos/taste-of-vadodara.png", width: 756, height: 252, sector: "F&B & EVENTS" },
  { name: "Narcissus The Royal", src: "/logos/narcissus-the-royal.png", width: 756, height: 252, sector: "HOSPITALITY" },
  { name: "Tvara Jewels", src: "/logos/tvara-jewels.png", width: 756, height: 252, sector: "FASHION & JEWELLERY" },
  { name: "Palkin", src: "/logos/palkin.png", width: 756, height: 252, sector: "FASHION" },
  { name: "Navyaa", src: "/logos/navyaa.png", width: 756, height: 252, sector: "FASHION" },
  { name: "Sitaare", src: "/logos/sitaare.png", width: 756, height: 252, sector: "LIFESTYLE" },
  { name: "D'lore", src: "/logos/dlore.png", width: 756, height: 252, sector: "FASHION & LIFESTYLE" },
  { name: "BAY '90", src: "/logos/bay-90.png", width: 756, height: 252, sector: "LIFESTYLE" },
  { name: "Canary", src: "/logos/canary.png", width: 756, height: 252, sector: "BRANDING" },
  { name: "Garden Corner", src: "/logos/garden-corner.png", width: 756, height: 252, sector: "F&B" },
  { name: "Mechtech Engineering", src: "/logos/mechtech-engineering.png", width: 756, height: 252, sector: "ENGINEERING" },
  { name: "Madhvi", src: "/logos/madhvi.png", width: 756, height: 252, sector: "BRANDING" },
  { name: "Plumz Studio", src: "/logos/plumz-studio.png", width: 756, height: 252, sector: "DESIGN" },
  { name: "Plasto Cleaning Care", src: "/logos/plasto-cleaning-care.png", width: 756, height: 252, sector: "FMCG" },
  { name: "Shreeji Ceramica", src: "/logos/shreeji-ceramica.png", width: 756, height: 252, sector: "INTERIORS" },
  { name: "Sarwa Mangal School", src: "/logos/sarwa-mangal-school.png", width: 756, height: 252, sector: "EDUCATION" },
];

const ROWS: { logos: ClientLogoEntry[]; reverse?: boolean; duration: string }[] = [
  {
    logos: CLIENT_LOGOS.slice(0, 11),
    reverse: false,
    duration: "52s",
  },
  {
    logos: CLIENT_LOGOS.slice(11, 22),
    reverse: true,
    duration: "58s",
  },
  {
    logos: CLIENT_LOGOS.slice(22, 32),
    reverse: false,
    duration: "48s",
  },
];

function LogoTile({
  logo,
  isHovered,
  onMouseHoverChange,
}: {
  logo: ClientLogoEntry;
  isHovered: boolean;
  onMouseHoverChange: (hovered: boolean) => void;
}) {
  return (
    <div
      title={`${logo.name} — ${logo.sector}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onMouseHoverChange(true);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") onMouseHoverChange(true);
      }}
      onPointerLeave={() => onMouseHoverChange(false)}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") onMouseHoverChange(false);
      }}
      className={`relative mx-2 flex h-[76px] w-[228px] shrink-0 items-center justify-center rounded-[12px] px-2 py-1 text-[#464645]/80 transition-all duration-300 md:mx-2.5 md:h-[84px] md:w-[252px] ${
        isHovered ? "bg-[#E9E2D9]" : "bg-[#E9E2D9]/35"
      }`}
    >
      <img
        src={`${mediaUrl(logo.src)}?v=2`}
        alt={logo.name}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain mix-blend-multiply transition-all duration-300 ${
          isHovered ? "scale-[1.03] opacity-100" : "opacity-85"
        }`}
      />
      <span
        className={`pointer-events-none type-mono-small absolute inset-x-3 bottom-1 truncate text-center text-[9px] tracking-[0.12em] transition-opacity duration-300 ${
          isHovered ? "opacity-75 text-[#464645]" : "opacity-0"
        }`}
      >
        {logo.name.toUpperCase()}
      </span>
    </div>
  );
}

/**
 * 3-row architectural client logo wall featuring real PNG client marks
 * hosted on Cloudflare R2 (`logos/`), pausing the active row only on true mouse hover.
 */
export default function ClientMarquee() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredTileKey, setHoveredTileKey] = useState<string | null>(null);

  return (
    <section
      id="clients"
      aria-label="Client brands"
      onPointerLeave={() => {
        setHoveredRow(null);
        setHoveredTileKey(null);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") {
          setHoveredRow(null);
          setHoveredTileKey(null);
        }
      }}
      className="relative overflow-hidden border-y border-[#464645]/15 bg-[#F4EFE9] pt-8 pb-10 md:pt-12 md:pb-12"
    >
      {/* Masked video-in-text bridge transitioning cleanly out of the Hero closing aperture */}
      <div className="container-digibird mb-7 text-center md:mb-10">
        <p className="type-mono-small mb-3 text-[#464645]/70">
          01 / brands in flight · 120+ collaborations
        </p>
        <MaskedHeading
          text="GROWING FUTURE BRANDS"
          tag="h2"
          mediaType="video"
          src={mediaUrl("/videos/landing-hero-v2.mp4")}
          poster={mediaUrl("/posters/landing-hero.jpg")}
          fillScale={1.22}
          parallax={26}
          drift={16}
          hoverZoom={0.07}
          brightness={1.08}
          outline
          outlineColor="rgba(70, 70, 69, 0.48)"
          outlineWidth={1.1}
          spotlight
          spotlightRadius={190}
          reveal="rise"
          trigger="view"
          duration={1.05}
          stagger={0.085}
          align="center"
          weight={700}
          tracking={-0.04}
          lineHeight={0.98}
          textScale={0.076}
          minFontSize={30}
          maxFontSize={108}
          className="text-[#464645]"
        />
      </div>

      {/* Left & right cream edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#F4EFE9] to-transparent md:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#F4EFE9] to-transparent md:w-32"
      />

      <div className="flex flex-col gap-3 md:gap-4">
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="overflow-hidden">
            <div
              className={
                row.reverse ? "marquee-track-reverse" : "marquee-track"
              }
              style={{
                animationDuration: row.duration,
                animationPlayState:
                  hoveredRow === rowIdx ? "paused" : "running",
              }}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex shrink-0 items-center"
                  aria-hidden={dup === 1}
                >
                  {row.logos.map((logo, idx) => {
                    const tileKey = `${rowIdx}-${dup}-${logo.name}-${idx}`;
                    return (
                      <LogoTile
                        key={tileKey}
                        logo={logo}
                        isHovered={hoveredTileKey === tileKey}
                        onMouseHoverChange={(hovered) => {
                          if (hovered) {
                            setHoveredRow(rowIdx);
                            setHoveredTileKey(tileKey);
                          } else {
                            setHoveredRow((prev) =>
                              prev === rowIdx ? null : prev
                            );
                            setHoveredTileKey((prev) =>
                              prev === tileKey ? null : prev
                            );
                          }
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
