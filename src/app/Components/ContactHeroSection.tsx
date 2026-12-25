
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Eyebrow from "./ui/Eyebrow";
import Button from "./ui/Button";
import FadeUp from "./animations/FadeUp";

export default function ContactHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(115deg,#092B40_0%,#0C3548_55%,#176273_100%)] px-6 py-10 md:px-12 md:py-14 lg:px-30 lg:py-10">

      <div className="inner-section mx-auto">

        {/* Breadcrumb */}
        <FadeUp>
          <nav
            aria-label="Breadcrumb"
            className="mb-16 flex items-center gap-4 text-sm text-white/80 md:mb-20"
          >
            <Link
              href="/"
              className="underline underline-offset-4 transition-colors hover:pink"
            >
              Home
            </Link>

            <span>/</span>

            <span className="text-white">Contact</span>
          </nav>
        </FadeUp>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.4fr_0.85fr] lg:gap-16">

          {/* Left Content */}
          <div className="pb-4">

            <FadeUp>
              <Eyebrow className="mb-8 text-pink">
                SPEAK WITH OUR TEAM
              </Eyebrow>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="text-white!">
                Start the right conversation.
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-white/75!">
                Tell us what your business needs—an audit, accounting
                support, tax advice or a focused review. We’ll discuss
                the scope and the next step with you.
              </p>
            </FadeUp>

            {/* CTA Buttons */}
            <FadeUp delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-3">

                <Button
                  href="#contact-form"
                  variant="primary"
                
                >
                  Send an enquiry
                </Button>

                <Button
                  href="https://wa.me/97144518600"
                  variant="secondary"
                  
                >
                  WhatsApp us
                </Button>

                <Button
                  href="#appointment"
                  variant="secondary"
                >
                  Book an appointment
                </Button>

              </div>
            </FadeUp>

          </div>

          {/* Right Office Card */}
          <FadeUp delay={0.2}>
            <div className="ml-auto w-full max-w-110 border-t-[5px] border-pink bg-white px-6 py-7 shadow-xl md:px-8 md:py-8">

              <Eyebrow className="mb-4 text-[#087F91]">
                DUBAI OFFICE
              </Eyebrow>

              <h2 className="text-xl! font-medium! leading-tight! tracking-tight! text-[#123B68]! md:text-[26px]!">
                Alchemii Audit & Accountanting
              </h2>

              {/* Address */}
              <p className="mt-5! border-b! border-[#D6DDE5]! pb-3! text-sm! leading-[1.8]! text-[#536174]! md:text-base!">
                Tamani Art offices
9th Floor 
Office No. 965D

                <br />
                Business Bay, Dubai, UAE
              </p>

              {/* Telephone */}
              <div className="border-b border-[#D6DDE5] py-4">
                <span className="text-xs text-[#788597]">
                  Telephone
                </span>

                <a
                  href="tel:+971 55 809 7727"
                  className="mt-1 block text-base font-semibold text-[#123B68] transition-colors hover:text-[#087F91]"
                >
                  +971 55 809 7727
                </a>
              </div>

              {/* Email */}
              <div className="border-b border-[#D6DDE5] py-4">
                <span className="text-xs text-[#788597]">
                  Email
                </span>

                <a
                  href="jayesshguptaa@thealchamii.com"
                  className="mt-1 block break-all text-base font-semibold text-[#123B68] transition-colors hover:text-[#087F91]"
                >
                  jayesshguptaa@thealchamii.com
                </a>
              </div>

              {/* Office Links */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">

                <Link
                  href="https://wa.me/+971558097727"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-[#087F91] underline underline-offset-4 transition-colors hover:text-[#123B68]"
                >
                  WhatsApp the team
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Office+1106+The+Prism+Business+Bay+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-[#087F91] underline underline-offset-4 transition-colors hover:text-[#123B68]"
                >
                  Get directions
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

              </div>

            </div>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}
