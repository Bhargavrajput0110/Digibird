import HeroSection from "@/components/sections/HeroSection";
import ClientMarquee from "@/components/sections/ClientMarquee";
import FeaturedProjectsCarousel from "@/components/sections/FeaturedProjectsCarousel";
import WhatWeDoSection from "@/components/sections/WhatWeDoSection";
import FieldsSection from "@/components/sections/FieldsSection";
import SpecialiseSection from "@/components/sections/SpecialiseSection";
import ImpactSection from "@/components/sections/ImpactSection";
import HowWeFlySection from "@/components/sections/HowWeFlySection";
import WhyDigibirdSection from "@/components/sections/WhyDigibirdSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientMarquee />
      <FeaturedProjectsCarousel />
      <WhatWeDoSection />
      <FieldsSection />
      <SpecialiseSection />
      <ImpactSection />
      <HowWeFlySection />
      <WhyDigibirdSection />
      <ContactSection />
    </>
  );
}

