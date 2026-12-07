
import type { ReactNode } from 'react';

import Eyebrow from '../Components/ui/Eyebrow';
import Button from '../Components/ui/Button';

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;

  buttonText: string;
  buttonHref: string;
  buttonVariant?: 'primary' | 'secondary' | 'inverse' | 'link';
  buttonClassName?: string;

  backgroundImage?: string;
  decoration?: ReactNode;

  // Circle pattern customization
  pattern?: boolean;
  patternSize?: string;
  patternPosition?: string;
  patternOpacity?: string;

  className?: string;
}

export default function CTASection({
  eyebrow = 'START A CONVERSATION',
  title,
  description,

  buttonText,
  buttonHref,
  buttonVariant = 'primary',
  buttonClassName = '',

  backgroundImage,
  decoration,

  // Pattern defaults
  pattern = true,
  patternSize = '620px',
  patternPosition = '-right-56 -top-[370px]',
  patternOpacity = 'border-white/15',

  className = '',
}: CTASectionProps) {
  return (
    <section
      className={`
        relative isolate overflow-hidden
        px-6 py-10
        md:px-12 md:py-20
        lg:px-30 lg:py-20
        ${className}
      `}
      style={
        backgroundImage
          ? {
              backgroundImage: `url("${backgroundImage}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }
          : undefined
      }
    >
      {/* Background Overlay */}
      <div
        className={`
          absolute inset-0 -z-10
          ${
            backgroundImage
              ? 'bg-[#082D45]/80'
              : 'bg-[linear-gradient(110deg,#153D68_0%,#153D68_45%,#BE80B0_100%)]'
          }
        `}
      />

      {/* Decorative Circle Pattern */}
      {pattern && (
        <div
          aria-hidden="true"
          className={`
            pointer-events-none absolute z-0
            ${patternPosition}
            rounded-full border
            ${patternOpacity}
          `}
          style={{
            width: patternSize,
            height: patternSize,
          }}
        />
      )}

      {/* Custom Decorations */}
      {decoration && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            z-0 overflow-hidden
          "
        >
          {decoration}
        </div>
      )}

      {/* Main Content */}
      <div
        className="
          inner-section relative z-10
          grid grid-cols-1 items-center
          gap-10
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-20
        "
      >
        {/* Left Content */}
        <div>
          <Eyebrow className="mb-5">
            {eyebrow}
          </Eyebrow>

          <h3 style={{color: 'white'}}
            className="
              text-4xl! font-medium!
              sm:text-5xl!
              lg:text-6xl!
            "
          >
            {title}
          </h3>
        </div>

        {/* Right Content */}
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
              href={buttonHref}
              variant={buttonVariant}
              className={buttonClassName}
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
