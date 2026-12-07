
import React from 'react';
import Eyebrow from './ui/Eyebrow';
import FadeUp from './animations/FadeUp';
import HighlightCard from './ui/HighlightCard';
import AboutCTA from './ui/AboutCTA';

const highlights = [
  {
    number: '01',
    title: 'Business-focused approach',
    description:
      'Professional financial support shaped around your business needs and priorities.',
  },
  {
    number: '02',
    title: 'Regulatory expertise',
    description:
      'Accounting, audit and tax guidance to help businesses navigate UAE requirements.',
  },
  {
    number: '03',
    title: 'Integrated services',
    description:
      'Accounting, taxation, audit and advisory expertise brought together under one roof.',
  },
];

function AboutSection() {
  return (
    <section className="section-wrapper px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24">
      <div className="inner-section">
        <div className="content-section block lg:flex justify-between gap-6">

          {/* Heading Section */}
          <div className="heading-section flex-1">
            <FadeUp>
              <Eyebrow className="my-5">
                ABOUT THE ALCHEMII
              </Eyebrow>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2>
                More Than Compliance. A Better Understanding of Business.
              </h2>
            </FadeUp>
          </div>

          {/* Paragraph Section */}
          <div className="para-section flex-1">
            <FadeUp delay={0.15}>
              <p
                style={{
                  marginTop: '16px',
                  color: 'var(--editor-ink)',
                  fontWeight: '500',
                }}
              >
                The Alchemii is a Dubai-based professional services firm
                bringing together accounting, audit, taxation and business
                advisory expertise.
              </p>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p style={{ marginTop: '12px' }}>
                Established with a focus on making financial management
                more structured and understandable, the firm supports
                businesses in maintaining accurate records, addressing
                regulatory requirements and understanding their financial
                position. Our approach is built around understanding each
                business, identifying its financial priorities and providing
                relevant professional guidance.
              </p>
            </FadeUp>

            {/* Reusable CTA Component */}
            <FadeUp delay={0.35}>
              <AboutCTA
                text="About The Alchemii"
                href="/about"
              />
            </FadeUp>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="highlights-grid mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">

          {highlights.map((item, index) => (
            <FadeUp
              key={item.number}
              delay={index * 0.12}
            >
              <HighlightCard
                number={item.number}
                title={item.title}
                description={item.description}
              />
            </FadeUp>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
