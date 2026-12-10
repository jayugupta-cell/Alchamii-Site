
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Button from "./ui/Button";
import Eyebrow from "./ui/Eyebrow";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// =================================
// SLIDER DATA
// =================================

const slides = [
  {
    id: 1,
    image: "/Herosliderfirst.png",
    alt: "Professional business team discussing financial strategy",
    eyebrow: "Established in the UAE in 2021",
    heading:
      "Chartered Accountant in Dubai for Businesses That Think Ahead.",
    description:
      "Financial decisions shape the future of every business. The Alchamii brings accounting, audit, taxation and advisory services together to help businesses understand their financial position, meet their responsibilities and plan their next move.",
  },
  {
    id: 2,
    image: "/Heroslidertwo.jpg",
    alt: "Business professionals collaborating on financial planning",
    eyebrow: "Clarity in Every Financial Decision",
    heading:
      "Accounting and Tax Solutions That Move Your Business Forward.",
    description:
      "From everyday accounting to complex tax requirements, our experienced team helps businesses stay compliant, make informed decisions and build stronger financial foundations.",
  },
  {
    id: 3,
    image: "/Herosliderthree.jpg",
    alt: "Professional advisors discussing business growth",
    eyebrow: "Your Partner in Business Growth",
    heading:
      "Expert Financial Guidance for a Changing Business World.",
    description:
      "We combine technical expertise with commercial understanding to help businesses navigate challenges, identify opportunities and plan confidently for the future.",
  },
];

const SLIDE_DURATION = 6;

// =================================
// HERO SECTION
// =================================

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);

  // Section reference
  const sectionRef = useRef<HTMLElement>(null);

  // Background image references
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Previous slide reference
  const previousIndexRef = useRef(0);

  // Content references
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Pagination progress reference
  const progressRef = useRef<HTMLDivElement>(null);

  // =================================
  // 1. VIEWPORT DETECTION
  // =================================

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",

        onEnter: () => setIsInView(true),
        onEnterBack: () => setIsInView(true),
        onLeave: () => setIsInView(false),
        onLeaveBack: () => setIsInView(false),
      });
    });

    return () => ctx.revert();
  }, []);

  // =================================
  // 2. INITIALIZE BACKGROUND IMAGES
  // =================================

  useEffect(() => {
    const images = imageRefs.current.filter(
      (image): image is HTMLDivElement => image !== null
    );

    gsap.set(images, {
      autoAlpha: 0,
      xPercent: 0,
    });

    gsap.set(imageRefs.current[0], {
      autoAlpha: 1,
      xPercent: 0,
    });
  }, []);

  // =================================
  // 3. SLIDER + TEXT + AUTOPLAY
  // =================================

  useEffect(() => {
    const previousIndex = previousIndexRef.current;

    const previousImage = imageRefs.current[previousIndex];
    const activeImage = imageRefs.current[activeIndex];

    const images = imageRefs.current.filter(
      (image): image is HTMLDivElement => image !== null
    );

    const contentElements = [
      eyebrowRef.current,
      headingRef.current,
      paragraphRef.current,
      ctaRef.current,
    ].filter(
      (element): element is HTMLDivElement => element !== null
    );

    let imageTimeline: gsap.core.Timeline | null = null;
    let contentTimeline: gsap.core.Timeline | null = null;
    let autoplayTimeline: gsap.core.Timeline | null = null;

    // =================================
    // IF HERO IS OUTSIDE VIEWPORT
    // =================================

    if (!isInView) {
      // Show only the current background
      images.forEach((image, index) => {
        gsap.set(image, {
          autoAlpha: index === activeIndex ? 1 : 0,
          xPercent: 0,
        });
      });

      previousIndexRef.current = activeIndex;

      // Keep content visible
      gsap.set(contentElements, {
        autoAlpha: 1,
        y: 0,
      });

      return;
    }

    // =================================
    // BACKGROUND SLIDE TRANSITION
    // =================================

    if (activeImage && previousIndex !== activeIndex) {
      // Prepare new image outside the right edge
      gsap.set(activeImage, {
        autoAlpha: 1,
        xPercent: 100,
      });

      imageTimeline = gsap.timeline();

      // Move previous image slightly left
      if (previousImage) {
        imageTimeline.to(
          previousImage,
          {
            xPercent: -12,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power3.inOut",
          },
          0
        );
      }

      // Bring new image into position
      imageTimeline.to(
        activeImage,
        {
          xPercent: 0,
          duration: 1.1,
          ease: "power3.inOut",
        },
        0
      );
    }

    previousIndexRef.current = activeIndex;

    // =================================
    // TEXT ANIMATION
    // =================================

    contentTimeline = gsap.timeline();

    contentTimeline.fromTo(
      contentElements,
      {
        autoAlpha: 0,
        y: 30,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      }
    );

    // =================================
    // PAGINATION PROGRESS
    // =================================

    if (progressRef.current) {
      gsap.set(progressRef.current, {
        scaleX: 1,
        transformOrigin: "right center",
      });

      // =================================
      // AUTOPLAY
      // =================================

      autoplayTimeline = gsap.timeline({
        onComplete: () => {
          setActiveIndex(
            (current) => (current + 1) % slides.length
          );
        },
      });

      autoplayTimeline.to(progressRef.current, {
        scaleX: 0,
        duration: SLIDE_DURATION,
        ease: "none",
      });
    }

    // =================================
    // CLEANUP
    // =================================

    return () => {
      imageTimeline?.kill();
      contentTimeline?.kill();
      autoplayTimeline?.kill();
    };

  }, [activeIndex, isInView]);

  // =================================
  // 4. MANUAL SLIDE NAVIGATION
  // =================================

  const goToSlide = (index: number) => {
    if (index === activeIndex) return;

    setActiveIndex(index);
  };

  const currentSlide = slides[activeIndex];

  // =================================
  // 5. JSX
  // =================================

  return (
    <section
      ref={sectionRef}
      className="
        hero-wrapper
        relative
        min-h-170 lg:min-h-185
        flex items-center
        px-6 md:px-12 lg:px-30
        py-24 pb-32
        overflow-hidden
        bg-ink
      "
    >

      {/* =================================
          BACKGROUND SLIDER
      ================================= */}

      <div className="absolute inset-0 z-0">

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={(element) => {
              imageRefs.current[index] = element;
            }}
            className="absolute inset-0"
            style={{
              opacity: index === 0 ? 1 : 0,
            }}
          >

            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />

            {/* Image Overlay */}

            <div
              className="
                absolute inset-0
                bg-[linear-gradient(to_right,#172E50_0%,rgb(23_46_80/0.95)_40%,rgb(23_46_80/0.75)_60%,transparent_100%)]
              "
            />

          </div>
        ))}

      </div>


      {/* =================================
          HERO CONTENT
      ================================= */}

      <div
        className="
          main-section
          relative z-10
          w-full
          max-w-212.5
        "
      >

        {/* Eyebrow */}

        <div ref={eyebrowRef}>
          <Eyebrow className="my-5">
            {currentSlide.eyebrow}
          </Eyebrow>
        </div>


        {/* Heading */}

        <h1
          ref={headingRef}
          className="
            mt-6
            text-white
            text-4xl
            md:text-5xl
            lg:text-6xl
          "
          style={{ color: "#FFFFFF" }}
        >
          {currentSlide.heading}
        </h1>


        {/* Description */}

        <p
          ref={paragraphRef}
          className="
            mt-6
            text-base md:text-lg
            w-full lg:w-[95%]
          "
          style={{ color: "#FFFFFF" }}
        >
          {currentSlide.description}
        </p>


        {/* CTA Buttons */}

        <div
          ref={ctaRef}
          className="flex flex-wrap gap-4 mt-8"
        >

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


      {/* =================================
          SLIDER PAGINATION
      ================================= */}

      <div
        className="
          absolute
          bottom-9
          left-8 md:left-20 lg:left-30
          z-20
          flex items-center gap-5
        "
      >

        {/* Slide Counter */}

        <span
          className="
            text-white/80
            text-xs
            font-medium
            tracking-widest
            tabular-nums
          "
        >
          0{activeIndex + 1} / 0{slides.length}
        </span>


        {/* Pagination Dots */}

        <div className="flex items-center gap-2">

          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              className={`
                relative
                h-1.75
                rounded-full
                overflow-hidden
                transition-all
                duration-500
                ease-out
                ${
                  activeIndex === index
                    ? "w-12 bg-white/35"
                    : "w-1.75 bg-white/45 hover:bg-white"
                }
              `}
            >

              {/* Active Progress */}

              {activeIndex === index && (
                <div
                  ref={progressRef}
                  className="
                    absolute inset-0
                    bg-white
                    rounded-full
                    origin-right
                  "
                />
              )}

            </button>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HeroSection;
