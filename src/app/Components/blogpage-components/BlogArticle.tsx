
import { PortableText } from "next-sanity";
import type { PortableTextComponents } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/types";

type Props = {
  body: PortableTextBlock[];
};

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-5 text-base! md:text-lg! leading-8! text-[#536174]!">
        {children}
      </p>
    ),

    h2: ({ children, value }) => (
      <h2
        id={`heading-${value._key}`}
        className="mt-14 mb-6 text-2xl! md:text-3xl! font-semibold! text-[#172E50]! scroll-mt-28"
      >
        {children}
      </h2>
    ),

    h3: ({ children, value }) => (
      <h3
        id={`heading-${value._key}`}
        className="mt-10 mb-4 text-xl! md:text-2xl! font-semibold! text-[#172E50]! scroll-mt-28!"
      >
        {children}
      </h3>
    ),

    h4: ({ children }) => (
      <h4 className="mt-8! mb-3! text-lg! font-semibold! text-[#172E50]!">
        {children}
      </h4>
    ),

    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-[#BE80B0] pl-6 italic text-[#536174]!">
        {children}
      </blockquote>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="my-6 ml-6 list-disc space-y-3 text-[#536174]">
        {children}
      </ul>
    ),

    number: ({ children }) => (
      <ol className="my-6 ml-6 list-decimal space-y-3 text-[#536174]">
        {children}
      </ol>
    ),
  },
};

export default function BlogArticle({ body }: Props) {
  return (
    <article className="blog-content">
      <PortableText
        value={body}
        components={portableTextComponents}
      />
    </article>
  );
}
