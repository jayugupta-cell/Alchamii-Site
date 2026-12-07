
import type { TOCItem } from "@/sanity/lib/blog";

type Props = {
  items: TOCItem[];
};

export default function BlogTableOfContents({ items }: Props) {
  return (
    <nav className="rounded-lg border border-[#D6DDE5] p-6">
      <h3 className="mb-6 text-lg! font-semibold! text-[#172E50]!">
        Table of Contents
      </h3>

      {items.length === 0 ? (
        <p className="text-sm text-red-500">
          No H2 or H3 headings found.
        </p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className={item.level === 3 ? "pl-5" : ""}
            >
              <a
                href={`#${item.id}`}
                className="text-sm text-[#536174] hover:text-[#496FB0]"
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
