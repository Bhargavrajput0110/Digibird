import type { Metadata } from "next";
import { SITE_META } from "@/data/digibird";

export const metadata: Metadata = {
  title: "Privacy Policy — digibird.in",
  description: "Privacy policy for digibird.in",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-space bg-[#F4EFE9] pt-[124px]! text-[#464645] md:pt-[152px]!">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="type-section-label text-[#464645]/75">
              / privacy policy
            </p>
            <p className="type-mono-small mt-3 text-[#464645]/75">
              Updated 2026
            </p>
          </div>

          <div className="space-y-8 md:col-span-9 max-w-[68ch]">
            <h1 className="type-principles text-[#464645]">Privacy Policy</h1>

            <p className="type-lead text-[#464645]/85">
              Digibird.in respects your privacy. This page
              explains what information we collect when you contact us and how
              we keep it safe.
            </p>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                1. Information you share with us
              </h2>
              <p className="type-body text-[#464645]/85">
                When you submit the project enquiry form on our website, we
                collect your name, business name, email address, phone or
                WhatsApp number, selected services, indicative budget range, and
                project notes strictly to respond to your enquiry.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                2. How we use that information
              </h2>
              <p className="type-body text-[#464645]/85">
                We use your details solely to discuss potential creative work,
                prepare proposals, and communicate regarding active projects. We
                never sell, rent, or trade your contact data to third parties.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                3. Contacting us about your data
              </h2>
              <p className="type-body text-[#464645]/85">
                To update or request deletion of your enquiry details, write to{" "}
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

