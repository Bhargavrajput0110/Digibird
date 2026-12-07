import { Suspense } from "react";
import type { Metadata } from "next";
import WorkExplorer from "@/components/sections/WorkExplorer";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Work — digibird.in",
  description:
    "Selected case studies and campaigns across Real Estate, FMCG, Hospitality, and Lifestyle brands.",
};

export default function WorkPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="min-h-[60vh] bg-[#464645] text-[#F4EFE9] flex items-center justify-center type-mono-small">
            Loading work...
          </div>
        }
      >
        <WorkExplorer />
      </Suspense>
      <ContactSection />
    </>
  );
}

