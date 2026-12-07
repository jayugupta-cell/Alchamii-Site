
'use client';

import { useState } from 'react';
import { Plus, X} from 'lucide-react';
import FadeUp from '../Components/animations/FadeUp';
import { homeFAQs } from '@/data/homeFAQs';
import Button from './ui/Button';
import Eyebrow from './ui/Eyebrow';

export default function HomeFAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section px-6 md:px-12 lg:px-30 py-16 md:py-20 lg:py-24">

      <div className="inner-section grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 items-start">

        {/* Left Content */}
        <div className="lg:sticky lg:top-24 self-start">

          <FadeUp>
            <Eyebrow className='my-5'>Common questions</Eyebrow>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h3 className="text-2xl! md:text-4xl! lg:text-5xl! font-medium text-ink max-w-md">
              Audit, accounting and tax FAQs.
            </h3>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-4 mb-6 max-w-md text-lg leading-relaxed text-gray-500">
              Concise answers to frequent questions from UAE businesses.
              Specific circumstances may require tailored professional advice.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <Button variant='primary'>Explore All FAQs</Button>
          </FadeUp>

        </div>

        {/* Right FAQ List */}
        <div className="lg:pr-3">

          {homeFAQs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
             
                <div key={faq.id} className="border-t border-border last:border-b">

                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start gap-5 py-7 text-left"
                  >
                    <span className="text-sm font-semibold text-pink pt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="flex-1 font-semibold text-ink text-sm md:text-[18px]">
                      {faq.question}
                    </span>

                    <span className="text-pink pt-1">
                      {isOpen ? <X size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-10 pr-8 pb-7">
                      <p className="text-gray-500 leading-relaxed">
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
