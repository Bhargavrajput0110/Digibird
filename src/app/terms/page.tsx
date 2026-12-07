import type { Metadata } from "next";
import { SITE_META } from "@/data/digibird";

export const metadata: Metadata = {
  title: "Terms — digibird.in",
  description: "Terms of use for digibird.in",
};

export default function TermsPage() {
  return (
    <section className="section-space bg-[#F4EFE9] pt-[124px]! text-[#464645] md:pt-[152px]!">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">/ terms</p>
            <p className="type-mono-small mt-3 text-[#464645]/75">
              Updated 2026
            </p>
          </div>

          <div className="space-y-8 md:col-span-9 max-w-[68ch]">
            <h1 className="type-principles text-[#464645]">Terms of Use</h1>

            <p className="type-lead text-[#464645]/85">
              By browsing {SITE_META.domain}, you agree to these simple terms
              governing website content and project enquiries.
            </p>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                1. Creative work & intellectual property
              </h2>
              <p className="type-body text-[#464645]/85">
                All photography, reels, brand systems, and copy showcased on
                this site belong to Digibird.in or their respective client partners
                and may not be reproduced or redistributed without permission.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                2. Proposals & engagements
              </h2>
              <p className="type-body text-[#464645]/85">
                Submitting a contact brief does not constitute a binding
                contract. Scope, deliverables, timelines, and retainers are
                governed by a signed statement of work.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">3. Questions</h2>
              <p className="type-body text-[#464645]/85">
                Reach us anytime at{" "}
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  {SITE_META.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

