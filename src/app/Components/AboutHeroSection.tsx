
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "./ui/Eyebrow";
import Button from "./ui/Button";

export default function AboutHeroSection() {
  return (
    <section className="bg-mist px-6 md:px-12 lg:px-30 py-8 md:py-12 lg:py-16">
      <div className="inner-section mx-auto">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-14 flex items-center gap-4 text-xs text-[#536174] md:mb-16"
        >
          <Link
            href="/"
            className="underline underline-offset-4 transition-colors hover:text-[#009EAF]"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-[#536174]">
            About Alchamii
          </span>
        </nav>

        {/* Hero Content */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20 ">

          {/* Left Content */}
          <div className="max-w-145">

            {/* Eyebrow */}
            <Eyebrow className="mb-5">
              Comprehensive services
            </Eyebrow>

            {/* Heading */}
            <h1>
              Professional services firm in Dubai 

            </h1>

            {/* Main Description */}
            <p
                style={{
                  marginTop: '16px',
                  color: 'var(--editor-ink)',
                  fontWeight: '500',
                }}
              >
                An audit, accounting and tax practice helping UAE businesses
              understand their obligations, strengthen their records and
              make informed decisions.
              </p>

            {/* Supporting Description */}
            <p className="mt-2">
              We work with mainland and free-zone companies, from
              owner-managed businesses to groups with more complex reporting
              needs. Each assignment starts with the company’s purpose, the
              applicable requirements and the evidence available—not a
              one-size-fits-all package.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-6">

               <Button
            variant="primary"
            href="/contact"
          >
            Request a proposal
          </Button>

          <Button
            variant="secondary"
            href="/services"
          >
            Explore all services
          </Button>

            </div>
          </div>

          {/* Right Image */}
          <div className="w-full">

            <div className="relative aspect-4/3 w-full overflow-hidden bg-[#D6DDE5]">
              <Image
                src="/images/about/about-hero.png"
                alt="Business professionals discussing financial matters in a Dubai office"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Image Caption */}
            <div className="bg-white px-5 py-5">
              <p className="text-xs font-medium tracking-[0.04em] text-[#496FB0]">
                Audit · Accounting · Tax · Advisory
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
