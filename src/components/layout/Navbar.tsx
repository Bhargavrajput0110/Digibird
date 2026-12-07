"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  FEATURED_PROJECTS,
  NAV_ITEMS,
  SERVICES_LIST,
  SITE_META,
} from "@/data/digibird";

type PreviewMenu = "Work" | "Services" | null;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [darkGlass, setDarkGlass] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<PreviewMenu>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let ticking = false;
    const syncNavbarAtmosphere = () => {
      ticking = false;
      setScrolled(window.scrollY > 24);
      const probeY = 52;
      const nodes = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
      let isDark = false;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = node.dataset.navTheme === "dark";
          break;
        }
      }
      setDarkGlass(isDark);
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncNavbarAtmosphere);
      }
    };

    syncNavbarAtmosphere();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setHoveredNav(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        onMouseLeave={() => {
          setHoveredNav(null);
          setOpenMenu(null);
        }}
        className="pointer-events-none fixed top-3 right-0 left-0 z-40 px-3 md:top-4 md:px-6"
      >
        <div className="container-digibird relative px-0!">
          {/* Adaptive Floating Frosted Glass Capsule (Cream on bright bands, Smoked Obsidian over darkroom cinema) */}
          <div
            className={`pointer-events-auto relative flex h-[64px] items-center justify-between overflow-hidden rounded-full border px-4 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[68px] md:px-6 ${
              darkGlass
                ? "border-[#F4EFE9]/16 bg-[#1C1C1B]/62 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(244,239,233,0.12)]"
                : scrolled
                ? "border-[#464645]/20 bg-[#F4EFE9]/84 shadow-[0_18px_48px_-18px_rgba(31,31,31,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]"
                : "border-[#F4EFE9]/35 bg-[#F4EFE9]/72 shadow-[0_14px_40px_-16px_rgba(31,31,31,0.32),inset_0_1px_0_rgba(255,255,255,0.65)]"
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              href="/"
              className="group relative z-10 inline-flex min-h-[44px] items-center px-1"
              aria-label="Digibird.in home"
            >
              <BrandMark tone={darkGlass ? "cream" : "charcoal"} />
            </Link>

            {/* Interactive Desktop Links with Sliding Pill + Kinetic Text Roll */}
            <nav
              aria-label="Primary"
              className="relative z-10 hidden items-center gap-1 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const isHovered = hoveredNav === item.label;
                const hasPreview =
                  item.label === "Work" || item.label === "Services";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => {
                      setHoveredNav(item.label);
                      setOpenMenu(
                        hasPreview ? (item.label as PreviewMenu) : null
                      );
                    }}
                    className={`group/nav relative inline-flex min-h-[40px] items-center rounded-full px-4 type-nav transition-colors duration-200 ${
                      active
                        ? darkGlass
                          ? "text-[#464645]"
                          : "text-[#F4EFE9]"
                        : isHovered
                        ? darkGlass
                          ? "text-[#F4EFE9]"
                          : "text-[#1F1F1F]"
                        : darkGlass
                        ? "text-[#F4EFE9]/75"
                        : "text-[#464645]"
                    }`}
                  >
                    {/* Active pill */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className={`absolute inset-0 -z-10 rounded-full transition-colors duration-300 ${
                          darkGlass ? "bg-[#F4EFE9]" : "bg-[#464645]"
                        }`}
                      />
                    )}

                    {/* Hover glass pill tracking cursor across inactive nav items */}
                    {isHovered && !active && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={`absolute inset-0 -z-10 rounded-full border ${
                          darkGlass
                            ? "border-[#F4EFE9]/15 bg-[#F4EFE9]/12"
                            : "border-[#464645]/15 bg-[#E9E2D9]/85"
                        }`}
                      />
                    )}

                    {/* Dual-line vertical kinetic roll */}
                    <span className="relative block overflow-hidden leading-[1.15]">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/nav:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/nav:translate-y-0"
                      >
                        {item.label}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA */}
            <div className="relative z-10 hidden items-center md:flex">
              <MagneticButton
                href={pathname === "/" ? "#contact" : "/contact"}
                variant={darkGlass ? "cream" : "charcoal"}
                className="min-h-[44px]! px-6! py-2!"
              >
                <span>Contact us</span>
              </MagneticButton>
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={`relative z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-4 type-nav backdrop-blur-md transition-colors md:hidden ${
                darkGlass
                  ? "border-[#F4EFE9]/25 bg-[#1C1C1B]/60 text-[#F4EFE9] hover:bg-[#F4EFE9] hover:text-[#464645]"
                  : "border-[#464645]/25 bg-[#F4EFE9]/60 text-[#464645] hover:bg-[#464645] hover:text-[#F4EFE9]"
              }`}
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
            </button>

            {/* Subtle scroll-progress track along capsule bottom */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX }}
              className={`pointer-events-none absolute right-6 bottom-0 left-6 h-[1.5px] origin-left transition-colors duration-300 ${
                darkGlass ? "bg-[#F4EFE9]/55" : "bg-[#464645]/45"
              }`}
            />
          </div>

          {/* Interactive Glass Mega-Preview Popover (Desktop Work & Services hover) */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto mt-2.5 hidden overflow-hidden rounded-[20px] border border-[#464645]/15 bg-[#F4EFE9]/86 p-5 shadow-[0_28px_64px_-20px_rgba(31,31,31,0.32),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl backdrop-saturate-150 md:block"
              >
                {openMenu === "Work" && (
                  <div>
                    <div className="mb-4 flex items-center justify-between border-b border-[#464645]/12 pb-3">
                      <span className="type-mono-small text-[#464645]/75">
                        / featured work
                      </span>
                      <Link
                        href="/work"
                        onClick={() => setOpenMenu(null)}
                        className="type-mono-small text-[#464645] underline decoration-[#464645]/35 underline-offset-4 hover:text-[#1F1F1F]"
                      >
                        View all work →
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {FEATURED_PROJECTS.map((proj, idx) => (
                        <Link
                          key={proj.id}
                          href={`/work/${proj.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group/card rounded-[14px] border border-transparent bg-[#E9E2D9]/55 p-2.5 transition-all duration-300 hover:border-[#464645]/20 hover:bg-[#E9E2D9]"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#2D2D2C]">
                            {proj.image.includes("/posters/") ? (
                              <>
                                <img
                                  src={proj.image}
                                  alt=""
                                  aria-hidden="true"
                                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-lg"
                                />
                                <img
                                  src={proj.image}
                                  alt={proj.title}
                                  className="relative z-10 mx-auto h-full w-auto max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105"
                                />
                              </>
                            ) : (
                              <img
                                src={proj.image}
                                alt={proj.title}
                                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105"
                              />
                            )}
                          </div>
                          <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                            <span className="type-body font-medium text-[#464645]">
                              {proj.title}
                            </span>
                            <span className="type-mono-small text-[#464645]/75">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="type-mono-small mt-0.5 truncate px-0.5 text-[11px] text-[#464645]/75">
                            {proj.category}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {openMenu === "Services" && (
                  <div>
                    <div className="mb-4 flex items-center justify-between border-b border-[#464645]/12 pb-3">
                      <span className="type-mono-small text-[#464645]/75">
                        / what we specialise in
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setOpenMenu(null)}
                        className="type-mono-small text-[#464645] underline decoration-[#464645]/35 underline-offset-4 hover:text-[#1F1F1F]"
                      >
                        Explore all services →
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      {SERVICES_LIST.map((srv, idx) => (
                        <Link
                          key={srv.id}
                          href={`/services#${srv.id}`}
                          onClick={() => setOpenMenu(null)}
                          className="group/srv flex flex-col justify-between rounded-[14px] border border-transparent bg-[#E9E2D9]/55 p-3 transition-all duration-300 hover:border-[#464645]/20 hover:bg-[#464645] hover:text-[#F4EFE9]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="h-14 w-12 shrink-0 overflow-hidden rounded-[8px] bg-[#464645]">
                              <img
                                src={srv.image}
                                alt={srv.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-[#464645]/75 transition-all duration-300 group-hover/srv:rotate-45 group-hover/srv:text-[#F4EFE9]" />
                          </div>

                          <div className="mt-4">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="type-card-title text-[19px]">
                                {srv.title}
                              </span>
                              <span className="type-mono-small opacity-75">
                                0{idx + 1}
                              </span>
                            </div>
                            <p className="type-mono-small mt-1.5 line-clamp-2 text-[12px] opacity-80">
                              {srv.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Fullscreen Frosted Charcoal Editorial Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#464645]/95 px-5 pt-6 pb-10 text-[#F4EFE9] backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center"
              >
                <BrandMark tone="cream" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#F4EFE9]/40 px-5 type-nav text-[#F4EFE9]"
              >
                Close
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              <span className="type-mono-small mb-2 text-[#F4EFE9]/75">
                / navigation
              </span>
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[56px] items-baseline justify-between border-b border-[#F4EFE9]/20 py-3 type-principles text-[#F4EFE9]"
                >
                  <span>{item.label}</span>
                  <span className="type-mono-small text-[#F4EFE9]/75">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#F4EFE9] px-7 type-nav text-[#464645]"
              >
                Contact us →
              </Link>
            </nav>

            <div className="flex flex-col gap-1.5 border-t border-[#F4EFE9]/20 pt-5 type-mono-small text-[#F4EFE9]/85">
              <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
              <div className="flex gap-4">
                {SITE_META.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s+/g, "")}`}>
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
