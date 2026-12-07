
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import FadeUp from "./animations/FadeUp";
import Button from "./ui/Button";
import Eyebrow from "./ui/Eyebrow";

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

type AboutFAQSectionProps = {
  eyebrow?: string;
  heading: string;
  description: string;
  faqs: FAQItem[];
  buttonText?: string;
  buttonHref?: string;
  className?: string;
};

export default function AboutFAQSection({
  eyebrow = "COMMON QUESTIONS",
  heading,
  description,
  faqs,
  buttonText,
  buttonHref,
  className = "",
}: AboutFAQSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      className={`faq-section px-6 py-16 md:px-12 md:py-20 lg:px-30 lg:py-24 ${className}`}
    >
      <div className="inner-section mx-auto grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

        {/* Left Content */}
        <div className="self-start lg:sticky lg:top-24">

          <FadeUp>
            <Eyebrow className="my-5">
              {eyebrow}
            </Eyebrow>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="max-w-md text-2xl! font-medium! text-ink! md:text-4xl! lg:text-5xl!">
              {heading}
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-4 mb-6 max-w-md text-base leading-relaxed text-gray-500 md:text-lg">
              {description}
            </p>
          </FadeUp>

          {buttonText && buttonHref && (
            <FadeUp delay={0.3}>
              <Button variant="primary" href={buttonHref}>
                {buttonText}
              </Button>
            </FadeUp>
          )}

        </div>

        {/* Right FAQ List */}
        <div className="lg:pr-3">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `about-faq-answer-${faq.id}`;

            return (
              <div
                key={faq.id}
                className="border-t border-border last:border-b"
              >

                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-start gap-5 py-6 text-left md:py-7"
                >
                  <span className="pt-1 text-sm font-semibold text-pink">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 text-sm font-semibold text-ink md:text-[18px]">
                    {faq.question}
                  </span>

                  <span className="pt-1 text-pink">
                    {isOpen ? (
                      <X size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </span>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div
                    id={answerId}
                    className="pb-7 pl-10 pr-8"
                  >
                    <p className="text-sm leading-[1.8] text-gray-500 md:text-base">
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
