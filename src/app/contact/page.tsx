import { Suspense } from "react";
import type { Metadata } from "next";
import ContactPageContent from "@/components/sections/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact — digibird.in",
  description:
    "Tell us about your brand. We reply to every enquiry within two working days.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#464645] text-[#F4EFE9] flex items-center justify-center type-mono-small">
          Loading contact...
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}

