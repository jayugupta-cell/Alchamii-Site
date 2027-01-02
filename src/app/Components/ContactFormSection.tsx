
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Eyebrow from "./ui/Eyebrow";
import FadeUp from "./animations/FadeUp";
import ContactForm from "../Components/forms/ContactFrom";

export default function ContactFormSection() {
  return (
    <section
      id="contact-form"
      className="bg-white px-6 py-16 md:px-12 md:py-20 lg:px-30 lg:py-24"
    >
      <div className="inner-section mx-auto">

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

          {/* Left Content */}
          <div className="max-w-lg">

            <FadeUp>
              <Eyebrow className="mb-7 text-[#087F91]">
                SEND US A MESSAGE
              </Eyebrow>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="text-4xl font-medium leading-[1.12] tracking-tight text-[#123B68] md:text-5xl">
                Tell us what you need.
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="mt-7 max-w-md text-base leading-[1.8] text-[#172E50] md:text-lg">
                Share the service, company location and deadline.
                We’ll direct your enquiry to the right person and
                discuss the next step.
              </p>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p className="mt-5 max-w-md text-sm leading-[1.8] text-[#536174] md:text-base">
                Please do not send passwords or sensitive financial
                records in your first message. See our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#087F91] underline underline-offset-4"
                >
                  privacy policy
                </Link>{" "}
                for information about website enquiries.
              </p>
            </FadeUp>

            {/* Alternative Contact Options */}
            <div className="mt-10 border-t border-[#D6DDE5]">

              <ContactOption
                label="Prefer to speak?"
                text="Call us"
                href="tel:+97144518600"
              />

              <ContactOption
                label="Have a short question?"
                text="WhatsApp us"
                href="https://wa.me/+971558097727"
                external
              />

              <ContactOption
                label="Need a meeting?"
                text="Book an appointment"
                href="#appointment"
              />

            </div>

            <FadeUp delay={0.3}>
              <p className="mt-8 text-sm leading-[1.8] text-[#536174]">
                If the form does not load,{" "}
                <a
                  href="mailto:jayesshguptaa@thealchamii.com"
                  className="text-[#087F91] underline underline-offset-4"
                >
                  email us directly
                </a>{" "}
                at{" "}
                <a
                  href="mailto:info@saifaudit.com"
                  className="text-[#087F91] underline underline-offset-4"
                >
                 jayesshguptaa@thealchamii.com
                </a>.
              </p>
            </FadeUp>

          </div>

          {/* Right Form */}
          <FadeUp delay={0.2}>
            <ContactForm />
          </FadeUp>

        </div>
      </div>
    </section>
  );
}

/* Alternative Contact Link */
function ContactOption({
  label,
  text,
  href,
  external = false,
}: {
  label: string;
  text: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#D6DDE5] py-5">

      <span className="text-sm text-[#536174] md:text-base">
        {label}
      </span>

      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#087F91] transition-colors hover:text-[#123B68] md:text-base"
      >
        {text}

        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>

    </div>
  );
}
