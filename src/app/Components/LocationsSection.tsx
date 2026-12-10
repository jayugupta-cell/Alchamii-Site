
import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';

import Eyebrow from '../Components/ui/Eyebrow';

export default function LocationsSection() {
  return (
    <section className="
      px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24
    ">
      <div className="inner-section mx-auto">

        {/* Section Heading */}
        <div className="
          mb-10
          grid grid-cols-1
          items-end gap-6
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-16
        ">

          <div>
            <Eyebrow className="mb-7">
              OUR LOCATIONS
            </Eyebrow>

            <h2 className="
              max-w-2xl
              text-4xl font-medium
              leading-[1.12] tracking-tight
              text-[#172E50]
              sm:text-5xl
            ">
              Close to your business in the UAE.
            </h2>
          </div>

          <p className="
            max-w-md
            text-sm leading-relaxed
            text-[#536174]
            lg:mb-1
          ">
            Dedicated financial and business support for
            companies operating across the UAE.
          </p>

        </div>

        {/* Main Content */}
        <div className="
          grid grid-cols-1
          gap-5
          lg:grid-cols-[1.8fr_0.9fr]
        ">

          {/* Google Map */}
          <div className="
            relative min-h-87.5
            overflow-hidden
            border border-[#D6DDE5]
            md:min-h-112.5
          ">
            <iframe
              title="The Alchamii location in Dubai"
              src="https://maps.google.com/maps?q=Business%20Bay%2C%20Dubai%2C%20UAE&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: 'absolute',
                inset: 0,
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Location Details */}
          <div className="flex flex-col gap-4">

            {/* Main Office */}
            <div className="
              flex-1
              border border-[#D6DDE5]
              bg-[#F7F9FA]
              p-6
            ">

              <span className="
                text-[10px] font-semibold
                tracking-[0.12em]
                text-pink
              ">
                MAIN OFFICE
              </span>

              <h3 className="
                mt-4! text-md! font-medium
                text-[#172E50]
              ">
                Dubai
              </h3>

              <p className="
                mt-2 text-sm! leading-relaxed
                text-[#536174]
              ">
                Business Bay, Dubai,
                United Arab Emirates
              </p>

              <div className="
                mt-5 flex flex-col gap-3
                text-sm text-[#172E50]
              ">

                {/* Replace with your verified contact details */}
                <a
                  href="tel:+971XXXXXXXXX"
                  className="flex items-center gap-2 hover:text-[#13AFC0]"
                >
                  <Phone size={14} />
                  +971 55 809 7727
                </a>

                <a
                  href="mailto:info@yourdomain.com"
                  className="flex items-center gap-2 hover:text-[#13AFC0]"
                >
                  <Mail size={14} />
                  jayesshguptaa@thealchamii.com
                </a>

              </div>
            </div>

            {/* UAE Support */}
            <div className="
              flex-1
              border border-[#D6DDE5]
              bg-[#F7F9FA]
              p-6
            ">

              <span className="
                text-[10px] font-semibold
                tracking-[0.12em]
                text-pink
              ">
                REGIONAL COVERAGE
              </span>

              <h3 className="
                mt-4 text-md! font-medium!
                text-[#172E50]
              ">
                Across the UAE
              </h3>

              <p className="
                mt-2! text-sm! leading-relaxed
                text-[#536174]
              ">
                Financial, accounting, audit and tax
                support for businesses across the
                UAE mainland and free zones.
              </p>

              <Link
                href="/services"
                className="
                  mt-4 inline-flex items-center gap-2
                  text-sm font-medium
                  text-[#172E50]
                  transition-colors
                  hover:text-[#13AFC0]
                "
              >
                Explore our services
                <ArrowRight size={14} />
              </Link>

            </div>

            {/* Consultation CTA */}
            <Link
              href="/contact"
              className="
                group flex items-center
                justify-between gap-4
                bg-[#123B68]
                p-6 text-white
                transition-colors
                hover:bg-[#172E50]
              "
            >
              <div>
                <span className="
                  text-[10px] font-semibold
                  tracking-[0.12em]
                  text-pink
                ">
                  PLAN A CONSULTATION
                </span>

                <p className="
                  mt-3 max-w-55
                  text-base! font-medium
                  leading-snug text-white!
                ">
                  Choose the right specialist
                  for your requirement.
                </p>
              </div>

              <ArrowRight
                size={19}
                className="
                  shrink-0 text-pink
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}
