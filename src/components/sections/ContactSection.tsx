"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Check, ChevronDown, RefreshCw, ShieldCheck } from "lucide-react";
import { CONTACT_SPEC, SITE_META } from "@/data/digibird";
import MagneticButton from "@/components/ui/MagneticButton";
import { RevealMask } from "@/components/ui/RevealText";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import StudioStatusStamp from "@/components/ui/StudioStatusStamp";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

interface ContactSectionProps {
  preselectedService?: string;
  isTopPage?: boolean;
}

export default function ContactSection({
  preselectedService,
  isTopPage = false,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(
    preselectedService ? [preselectedService] : []
  );
  const [budget, setBudget] = useState("");
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [challengePrompt, setChallengePrompt] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const turnstileRef = useRef<HTMLDivElement | null>(null);

  const loadChallenge = useCallback(async () => {
    try {
      const res = await fetch("/api/contact/challenge", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { prompt?: string; token?: string };
      if (data.prompt && data.token) {
        setChallengePrompt(data.prompt);
        setCaptchaToken(data.token);
        setCaptchaAnswer("");
      }
    } catch {
      // Keep interactive retry available
    }
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) {
      loadChallenge();
    }
  }, [loadChallenge]);

  const renderTurnstileWidget = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    const w = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: {
            sitekey: string;
            theme: string;
            callback: (t: string) => void;
            "expired-callback": () => void;
          }
        ) => void;
      };
    };
    if (w.turnstile && turnstileRef.current.childElementCount === 0) {
      w.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "dark",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setBudgetOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBudgetOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((item) => item !== need) : [...prev, need]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your name and email address.");
      return;
    }

    if (TURNSTILE_SITE_KEY) {
      if (!turnstileToken) {
        setStatus("error");
        setErrorMsg("Please complete the human verification check.");
        return;
      }
    } else if (!captchaAnswer.trim() || !captchaToken) {
      setStatus("error");
      setErrorMsg("Please solve the quick verification check to continue.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          email,
          phone,
          needs: selectedNeeds,
          budget,
          message,
          website,
          captchaToken,
          captchaAnswer,
          turnstileToken,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok) {
        if (!TURNSTILE_SITE_KEY) loadChallenge();
        throw new Error(payload.error || "Unable to send enquiry");
      }

      setStatus("success");
      setName("");
      setBrand("");
      setEmail("");
      setPhone("");
      setSelectedNeeds([]);
      setBudget("");
      setMessage("");
      setCaptchaAnswer("");
      if (!TURNSTILE_SITE_KEY) loadChallenge();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error && err.message !== "Unable to send enquiry"
          ? err.message
          : `Something went wrong. Please email us directly at ${SITE_META.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      data-nav-theme="dark"
      className={`relative bg-[#464645] pt-[98px] pb-14 text-[#F4EFE9] md:pt-[108px] md:pb-16 ${isTopPage ? "pt-[124px]! md:pt-[144px]!" : ""
        }`}
    >
      <div className="charcoal-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="container-digibird relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline + Lead + Direct Email/Phones at bottom */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <p className="type-section-label mb-3.5 text-[#F4EFE9]/75">
                {CONTACT_SPEC.label}
              </p>

              <h2 className="type-contact max-w-[14ch] text-[#F4EFE9]">
                <RevealMask>Let&apos;s fly</RevealMask>
                <RevealMask delay={0.06}>the Digibird.in</RevealMask>
                <RevealMask delay={0.12}>way.</RevealMask>
              </h2>

              <p className="type-lead mt-4 max-w-[30ch] text-[#F4EFE9]/85">
                {CONTACT_SPEC.lead}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 type-body text-[#F4EFE9]/85">
              <StudioStatusStamp className="mb-1.5" />
              <CopyEmailButton email={SITE_META.email} tone="cream" />
              {SITE_META.phones.map((ph) => (
                <a
                  key={ph}
                  href={`tel:${ph.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[38px] w-fit items-center transition-opacity hover:opacity-75"
                >
                  {ph}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Minimal Underline Form matching PDF */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Row 1: 3 Columns */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="group/field">
                  <label
                    htmlFor="contact-name"
                    className="type-mono-small block text-[#F4EFE9]/75 transition-colors group-focus-within/field:text-[#F4EFE9]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full min-h-[44px] border-b border-[#F4EFE9]/40 bg-transparent pb-2 text-[17px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/40 focus:border-[#F4EFE9] focus:outline-none transition-colors"
                  />
                </div>

                <div className="group/field">
                  <label
                    htmlFor="contact-brand"
                    className="type-mono-small block text-[#F4EFE9]/75 transition-colors group-focus-within/field:text-[#F4EFE9]"
                  >
                    Brand / business
                  </label>
                  <input
                    id="contact-brand"
                    name="brand"
                    type="text"
                    autoComplete="organization"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="mt-2 w-full min-h-[44px] border-b border-[#F4EFE9]/40 bg-transparent pb-2 text-[17px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/40 focus:border-[#F4EFE9] focus:outline-none transition-colors"
                  />
                </div>

                <div className="group/field">
                  <label
                    htmlFor="contact-email"
                    className="type-mono-small block text-[#F4EFE9]/75 transition-colors group-focus-within/field:text-[#F4EFE9]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full min-h-[44px] border-b border-[#F4EFE9]/40 bg-transparent pb-2 text-[17px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/40 focus:border-[#F4EFE9] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Phone / WhatsApp in first column */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="group/field">
                  <label
                    htmlFor="contact-phone"
                    className="type-mono-small block text-[#F4EFE9]/75 transition-colors group-focus-within/field:text-[#F4EFE9]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full min-h-[44px] border-b border-[#F4EFE9]/40 bg-transparent pb-2 text-[17px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/40 focus:border-[#F4EFE9] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Row 3: Multi-select Pill Checkboxes */}
              <div>
                <p className="type-mono-small mb-3.5 text-[#F4EFE9]/75">
                  What do you need?
                </p>
                <div className="flex flex-wrap gap-3">
                  {CONTACT_SPEC.needs.map((need) => {
                    const checked = selectedNeeds.includes(need);
                    return (
                      <button
                        key={need}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleNeed(need)}
                        className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-5 py-2 type-nav transition-all duration-200 cursor-pointer ${checked
                            ? "border-[#F4EFE9] bg-[#F4EFE9] text-[#464645]"
                            : "border-[#F4EFE9]/40 bg-transparent text-[#F4EFE9] hover:border-[#F4EFE9]/85"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] transition-colors ${checked
                              ? "bg-[#464645] text-[#F4EFE9]"
                              : "bg-[#F4EFE9] text-transparent"
                            }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{need}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: Monthly Budget Accessible Dropdown */}
              <div ref={dropdownRef} className="relative">
                <span
                  id="budget-label"
                  className="type-mono-small block text-[#F4EFE9]/75"
                >
                  Monthly budget
                </span>

                <button
                  type="button"
                  aria-labelledby="budget-label"
                  aria-expanded={budgetOpen}
                  aria-haspopup="listbox"
                  onClick={() => setBudgetOpen((o) => !o)}
                  className="mt-2 flex min-h-[48px] w-full items-center justify-between border-b border-[#F4EFE9]/40 pb-2 text-left text-[17px] font-medium text-[#F4EFE9] transition-colors hover:border-[#F4EFE9]/85 focus:border-[#F4EFE9] focus:outline-none cursor-pointer"
                >
                  <span className={budget ? "text-[#F4EFE9]" : "text-[#F4EFE9]/85"}>
                    {budget || "Select a range"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#F4EFE9]/75 transition-transform duration-200 ${budgetOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {budgetOpen && (
                  <ul
                    role="listbox"
                    aria-labelledby="budget-label"
                    className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-[12px] border border-[#F4EFE9]/20 bg-[#3A3A39] py-1.5 shadow-2xl"
                  >
                    {CONTACT_SPEC.budgetRanges.map((range) => {
                      const active = budget === range;
                      return (
                        <li key={range}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => {
                              setBudget(range);
                              setBudgetOpen(false);
                            }}
                            className={`flex min-h-[44px] w-full items-center justify-between px-4 py-2.5 text-left text-[16px] font-medium transition-colors cursor-pointer ${active
                                ? "bg-[#F4EFE9] text-[#464645]"
                                : "text-[#F4EFE9] hover:bg-[#464645]"
                              }`}
                          >
                            <span>{range}</span>
                            {active && <Check className="h-4 w-4" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Row 5: Tell us more */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="type-mono-small block text-[#F4EFE9]/75"
                >
                  Tell us more
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full resize-none border-b border-[#F4EFE9]/40 bg-transparent py-2 text-[17px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/40 focus:border-[#F4EFE9] focus:outline-none transition-colors"
                />
              </div>

              {/* Hidden Anti-Bot Honeypot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="contact-company-website">Website</label>
                <input
                  id="contact-company-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Anti-Spam Captcha Verification */}
              <div className="rounded-[12px] border border-[#F4EFE9]/20 bg-[#3A3A39]/70 px-4 py-3.5">
                {TURNSTILE_SITE_KEY ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 type-mono-small text-[#F4EFE9]/80">
                      <ShieldCheck className="h-4 w-4 text-[#F4EFE9]/85" />
                      <span>Human verification</span>
                    </span>
                    <Script
                      src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                      strategy="afterInteractive"
                      onLoad={renderTurnstileWidget}
                    />
                    <div ref={turnstileRef} />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <label
                      htmlFor="contact-captcha"
                      className="inline-flex items-center gap-2.5 type-mono-small text-[#F4EFE9]/85"
                    >
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#F4EFE9]/85" />
                      <span>
                        Captcha verification:{" "}
                        <strong className="font-semibold text-[#F4EFE9]">
                          {challengePrompt ? `${challengePrompt} = ?` : "..."}
                        </strong>
                      </span>
                    </label>

                    <div className="flex items-center gap-2">
                      <input
                        id="contact-captcha"
                        name="captchaAnswer"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        required
                        placeholder="Answer"
                        value={captchaAnswer}
                        onChange={(e) => setCaptchaAnswer(e.target.value)}
                        className="h-10 w-24 rounded-[8px] border border-[#F4EFE9]/30 bg-[#464645] px-3 text-center text-[15px] font-medium text-[#F4EFE9] placeholder:text-[#F4EFE9]/45 focus:border-[#F4EFE9] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={loadChallenge}
                        aria-label="Refresh captcha question"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#F4EFE9]/25 text-[#F4EFE9]/80 transition-colors hover:border-[#F4EFE9] hover:text-[#F4EFE9] cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Feedback */}
              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-[12px] border border-[#F4EFE9]/30 bg-[#3A3A39] px-4 py-3 type-mono-small text-[#F4EFE9]"
                >
                  {errorMsg}
                </p>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="rounded-[12px] border border-[#F4EFE9]/30 bg-[#3A3A39] px-5 py-4"
                >
                  <p className="type-body text-[#F4EFE9]">
                    Brief received — we&apos;ll reply within two working days.
                  </p>
                  <p className="type-mono-small mt-1 text-[#F4EFE9]/75">
                    Sent to {SITE_META.email}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  variant="cream"
                  disabled={status === "submitting"}
                  className="min-h-[52px] px-8"
                >
                  {status === "submitting" ? "Sending..." : "Contact us →"}
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

