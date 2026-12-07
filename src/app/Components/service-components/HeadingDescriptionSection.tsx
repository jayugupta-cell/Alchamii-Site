
import React from "react";
import type { HeadingDescriptionData } from "@/types/servicePage";
import Eyebrow from "../ui/Eyebrow";
import AboutCTA from "../ui/AboutCTA";

type HeadingDescriptionSectionProps = HeadingDescriptionData;

function HeadingDescriptionSection({
  heading,
  descriptions,
  eyebrow,
  showSideBox,
  backgroundColor,
  linktext,
  linkurl,
  sidebox,
}: HeadingDescriptionSectionProps) {
  return (
    <section
      className="px-6 py-12 md:px-12 md:py-16 lg:px-30 lg:py-24"
      style={{
        backgroundColor: backgroundColor || "#ffffff",
      }}
    >
      <div
        className={`inner-container grid gap-10 lg:gap-16 ${
          showSideBox && sidebox
            ? "lg:grid-cols-[1.1fr_1fr]"
            : "grid-cols-1"
        }`}
      >
        {/* Main Content */}
        <div className="content-container">
          {eyebrow && (
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          )}

          <h2>{heading}</h2>

          <div className="mt-6 space-y-5">
            {descriptions?.map((item) => (
              <p
                key={item._key}
                className="text-base! leading-8! text-gray-600!"
              >
                {item.text}
              </p>
            ))}
          </div>
          <AboutCTA text={linktext}
          href = {linkurl}/>
        </div>

        {/* Side Box */}
        {showSideBox && sidebox && (
          <aside className="h-fit border-l-[3px] border-[#009CA6] bg-[#EDF5F7] px-6 py-8 md:px-7 md:py-9">
            <h3 className="mb-5! text-xl! font-medium! text-[#172E50]!">
              {sidebox.heading}
            </h3>

            <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-gray-600">
              {sidebox.points?.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
}

export default HeadingDescriptionSection;
