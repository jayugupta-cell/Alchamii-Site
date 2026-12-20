import React from "react";
import type { Metadata } from "next";
import AboutHeroSection from "../Components/AboutHeroSection";
import ServicesStrip from "../Components/ServicesStrip";
import SplitContentSection from "../Components/SplitContentSection";
import ConnectedExpertiseSection from "../Components/ConnectedExpertiseSection";
import ProcessSection from "../Components/ProcessSection";
import CTASection from "../Components/CTASection";
import AboutFAQSection from "../Components/AboutFAQSection";
import { aboutFAQs } from "@/data/aboutFAQs";


export const metadata: Metadata = {
  title: "About Us | The Alchamii",
  description:
    "Learn about The Alchamii, a Dubai-based chartered accountancy firm providing audit, accounting, tax and business advisory services.",
  alternates: {
    canonical: "https://thealchamii.com/about",
  },
};

function page() {
  return (
    <>
      <AboutHeroSection />
      <ServicesStrip />
      <SplitContentSection
        eyebrow="Who We Are"
        heading="Professional Knowledge. A Practical Understanding of Business."
        paragraphs={[
          "Every business has its own structure, ambitions and challenges. Its financial requirements are shaped by the way it operates, the industry it serves and the decisions it makes.",

          "At The Alchemii, we bring together different areas of financial expertise to help businesses manage these responsibilities through a more connected and structured approach.",

          "From financial reporting and regulatory requirements to taxation and business advisory, our focus is on understanding the bigger picture rather than looking at individual requirements in isolation.",

          "We aim to make complex financial matters easier to understand, helping businesses move forward with greater clarity and confidence.",
        ]}
        ctaText="Learn more about our approach"
        ctaHref="/contact"
      />
      <ConnectedExpertiseSection
        eyebrow="WHAT WE DO"
        heading="Connected expertise, clearly scoped."
        description="Our teams can support a focused requirement or coordinate related workstreams. The right combination depends on your company, not a fixed plan."
        cards={[
          {
            number: "01",
            title: "Audit & assurance",
            description:
              "Financial statement audits, internal audit and specialist reviews with a defined scope and reporting purpose.",
            linkText: "Explore audit & assurance",
            link: "/services/audit",
          },
          {
            number: "02",
            title: "Accounting & reporting",
            description:
              "Bookkeeping, reconciliations, management information and support for reliable financial records.",
            linkText: "Explore accounting & reporting",
            link: "/services/accounting",
          },
          {
            number: "03",
            title: "UAE tax",
            description:
              "VAT, Corporate tax, tax-agent support, transfer pricing and benchmarking grounded in each company's facts.",
            linkText: "Explore UAE tax",
            link: "/services/tax",
          },
          {
            number: "04",
            title: "Business advisory",
            description:
              "Due diligence, feasibility, financial analysis and other decision-focused assignments.",
            linkText: "Explore business advisory",
            link: "/services/advisory",
          },
        ]}
        featured={{
          eyebrow: "SPECIALIST TAX WORK",
          title: "Transfer pricing and benchmarking",
          description:
            "Related-party transactions need supportable pricing and documentation. We help assess the facts, develop arm's-length analyses and prepare benchmarking studies suited to the UAE requirements and the business's transactions.",
          links: [
            {
              text: "Transfer pricing services",
              href: "/services/tax/transfer-pricing",
            },
            {
              text: "Benchmarking studies",
              href: "/services/tax/transfer-pricing/benchmarking-studies",
            },
          ],
        }}
      />
      <ProcessSection
        eyebrow="OUR APPROACH"
        heading="Every Business Is Different. So Is the Right Approach."
        description="We do not believe in applying the same solution to every business. Our approach begins with understanding the organisation, its financial position and the requirements it needs to address."
        steps={[
          {
            number: "01",
            title: "Understand",
            description:
              "We begin by learning about the business, its activities, structure and priorities.",
          },
          {
            number: "02",
            title: "Assess",
            description:
              "We identify relevant financial, accounting, tax and regulatory considerations based on the business's requirements.",
          },
          {
            number: "03",
            title: "Guide",
            description:
              "We provide professional guidance that is practical, relevant and aligned with the agreed scope of work.",
          },
          {
            number: "04",
            title: "Support",
            description:
              "We focus on clear communication and a structured approach throughout the professional engagement.",
          },
        ]}
      />

       <AboutFAQSection
        eyebrow="ABOUT Alchamii"
        heading="Questions about our firm and services."
        description="Learn more about our experience, the businesses we support and how we approach professional engagements."
        faqs={aboutFAQs}
        buttonText="Contact our team"
        buttonHref="/contact"
      />

       <SplitContentSection
        eyebrow="Our Perspective on Business in the UAE"
        className="bg-mist!"
        heading="Understanding the Environment Businesses Operate In."
        paragraphs={[
          "The UAE offers businesses a dynamic environment with diverse industries, company structures and regulatory frameworks. Operating successfully requires an understanding of the financial responsibilities that come with this environment.",

          "Based in Dubai, The Alchemii works with an appreciation of the UAE business landscape and the importance of sound financial management.",

          "We aim to help organisations approach their accounting, audit, taxation and advisory requirements with greater structure, clarity and confidence.",
        ]}
        ctaText="Learn more about our approach"
        ctaHref="/contact"
      />

      <CTASection
        title="Let's Start With a Conversation."
        description="Whether you are establishing a new organisation, managing ongoing financial responsibilities or looking for a clearer approach to your business requirements, we welcome the opportunity to understand your needs."
        buttonText="Request a Internal Audit Perposal"
        buttonHref="/contact"
        patternOpacity="border-white/10"
        patternSize="680px"
      />
    </>
  );
}

export default page;
