import AboutSection from "./Components/AboutSection";
import HeroSection from "./Components/HeroSection";
import HomeFAQSection from "./Components/HomeFAQs";
import ServicesStrip from "./Components/ServicesStrip";
import CTASection from "./Components/CTASection";
import WhyChooseUsSection from "./Components/WhyChooseUsSection";
import ConnectedCapability from "./Components/ConnectedCapability";
import SectorExperience from "./Components/SectorExperience";
import LocationsSection from "./Components/LocationsSection";
import ServiceSection from "./Components/ServiceSection";
import FreeZoneSection from "./Components/FreeZoneSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://thealchamii.com"),

  title: {
    default: "The Alchamii | Chartered Accountants in Dubai",
    template: "%s | The Alchamii",
  },

  description:
    "Professional audit, accounting, taxation and financial advisory services in Dubai and the UAE.",

  openGraph: {
    type: "website",
    siteName: "The Alchamii",
    locale: "en_AE",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesStrip />
      <AboutSection />
      <ServiceSection />
      <CTASection
        title="Appointed ICV auditor by Dubai Municipality"
        description="ICV certification support for Dubai Municipality suppliers. We confirm the buyer’s requirements and applicable programme before starting."
        buttonText="Exprole Dubai ICV Certification"
        buttonHref="/contact"
        patternOpacity="border-white/10"
        patternSize="750px"
      />
      <ConnectedCapability/>
      <FreeZoneSection/>
      <SectorExperience/>
      <WhyChooseUsSection/>
      <HomeFAQSection />
      <LocationsSection/>
      <CTASection
        title="Start with the risks that matter."
        description="Tell us about your business, the processes you want reviewed and the decisions the report needs to support."
        buttonText="Request a Internal Audit Perposal"
        buttonHref="/contact"
        patternOpacity="border-white/10"
        patternSize="750px"
      />
      
      
    </>
  );
}
