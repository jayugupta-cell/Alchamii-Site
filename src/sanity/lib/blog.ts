
import type { BlogPortableTextBlock } from "@/types/blog";

export type TOCItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export function getTableOfContents(
  body: BlogPortableTextBlock[]
): TOCItem[] {
  return body
    .filter(
      (block) =>
        block._type === "block" &&
        ["h2", "h3"].includes(block.style ?? "")
    )
    .map((block) => ({
      id: `heading-${block._key}`,
      text: block.children
        .map((child) => child.text)
        .join(""),
      level: (block.style === "h3" ? 3 : 2) as 2 | 3,
    }))
    .filter((item) => item.text.trim().length > 0);
}
