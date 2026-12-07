
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  aside: ReactNode;
};

export default function BlogLayout({ children, aside }: Props) {
  return (
    <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-24 py-16 md:py-20 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-12">

        {/* Main article */}
        <article className="min-w-0">
          {children}
        </article>

        {/* Sticky Table of Contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            {aside}
          </div>
        </aside>

      </div>
    </div>
  );
}
