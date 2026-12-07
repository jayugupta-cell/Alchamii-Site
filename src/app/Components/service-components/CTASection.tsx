import React from 'react'
import type { ctaSectionData } from '@/types/servicePage'
import Eyebrow from '../ui/Eyebrow'
import Button from '../ui/Button'

type CTASectionProps = ctaSectionData;

function CTASection({
    eyebrow,
    heading,
    description,
    buttonLink,
    buttonText
}: CTASectionProps) {
  return (
    <section className='bg-[linear-gradient(110deg,#173F65_0%,#24466D_48%,#A77BAA_100%)] px-6 py-10
        md:px-12 md:py-20
        lg:px-30 lg:py-20'>
     <div
        className="
          inner-section relative z-10
          grid grid-cols-1 items-center
          gap-10
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-20
        "
      >
        <div className="mb-10">
          {eyebrow && (
            <Eyebrow className="mb-6">
              {eyebrow}
            </Eyebrow>
          )}

          <h3 className='text-white! text-4xl!'>{heading}</h3>
        </div>
        <div className="lg:pt-8">
          <p style={{color: 'white'}}
            className="
              max-w-xl
              text-lg leading-relaxed text-white/90
              md:text-xl
            "
          >
            {description}
          </p>

          <div className="mt-8 md:mt-9">
            <Button
              href={buttonLink}
              variant= "primary"
            >
              {buttonText}
            </Button>
          </div>
        </div>
    </div>
    </section>
  )
}

export default CTASection