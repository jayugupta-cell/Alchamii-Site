"use client";

import React, { useState } from "react";
import type { FAQSectionData } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";

type FAQSectionProps = FAQSectionData;

function FAQSection({
  eyebrow,
  heading,
  faqs,
  backgroundColor
}: FAQSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section className="px-6 py-16 md:px-12 md:py-20 lg:px-30 lg:py-24"
    style={{
        backgroundColor: backgroundColor || "#ffffff",
      }}>
      <div className="inner-container">

        {/* Section Header */}
        <div className="mb-10">
          {eyebrow && (
            <Eyebrow className="mb-6">
              {eyebrow}
            </Eyebrow>
          )}

          <h3>{heading}</h3>
        </div>

        {/* FAQ List */}
        <div className="border-t border-[#D6DDE5]">
          {faqs?.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq._key}
                className="border-b border-[#D6DDE5]"
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 py-7 text-left"
                >
                  {/* Number */}
                  <span className="w-10 shrink-0 text-sm! font-semibold text-pink">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Question */}
                  <span className="flex-1 text-base font-semibold text-[#172E50] md:text-lg">
                    {faq.question}
                  </span>

                  {/* Toggle Icon */}
                  <span className="shrink-0 text-xl font-medium text-pink">
                    {isOpen ? "×" : "+"}
                  </span>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div className="pb-7 pl-14 pr-8">
                    <p className="text-base leading-7 text-[#536174]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FAQSection;
