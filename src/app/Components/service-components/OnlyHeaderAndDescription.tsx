import { PortableText } from "@portabletext/react";
import Image from "next/image";
import type { OnlyHeadingAndDescription } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";
import { urlFor } from "@/sanity/lib/image";

type OnlyHeadingAndDescriptionProps = OnlyHeadingAndDescription;

function OnlyHeaderAndDescription({
  backgroundColor,
  eyebrow,
  heading,
  description,
  showImage,
  image,
}: OnlyHeadingAndDescriptionProps) {
  return (
    <section
      className="px-6 py-12 md:px-12 md:py-16 lg:px-30 lg:py-24"
      style={{
        backgroundColor: backgroundColor || "#ffffff",
      }}
    >
      <div className="content-container">

        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-12 lg:gap-16">

          {/* Left Content */}
          <div className={`w-full ${showImage && image?.asset ? "md:w-1/2" : "md:w-full"}`}>

            {eyebrow && (
              <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
            )}

            <h2 className="mb-3!">{heading}</h2>

            <div className="description text-base! leading-8! text-gray-600!">
              <PortableText value={description} />
            </div>

          </div>

          {/* Right Image */}
          {showImage && image?.asset && (
            <div className="relative w-full overflow-hidden aspect-4/3 md:w-1/2">
              <Image
                src={urlFor(image).width(1200).url()}
                alt={image.alt || heading}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default OnlyHeaderAndDescription;