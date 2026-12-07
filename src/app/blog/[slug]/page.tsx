
import { notFound } from "next/navigation";

import { client } from "@/sanity/lib/client";
import { blogPageQuery } from "@/sanity/lib/queries";

import BlogContentRender from "@/app/Components/blogpage-components/BlogContentRenderer";
import BlogArticle from "@/app/Components/blogpage-components/BlogArticle";
import BlogLayout from "@/app/Components/blogpage-components/BlogLayout";
import BlogTableOfContents from "@/app/Components/blogpage-components/BlogTableOfContents";

import { getTableOfContents } from "@/sanity/lib/blog";
import type { BlogSectionData } from "@/types/blog";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;

  const page = await client.fetch(blogPageQuery, { slug });

  if (!page) notFound();

  // Get Hero Sections
  const heroSections = (page.sections ?? []).filter(
    (section: BlogSectionData) =>
      section._type === "blogHeroSection"
  );

  // Get Article Section
  const articleSection = (page.sections ?? []).find(
    (section: BlogSectionData) =>
      section._type === "blogArticle"
  );

  // Get Article Body
  const articleBody = articleSection?.body ?? [];

  // Generate Table of Contents
  const tocItems = getTableOfContents(articleBody);

  return (
    <main>
      {/* Full-width Hero */}
      <BlogContentRender sections={heroSections} />

      {/* Article and Table of Contents */}
      {articleSection && (
        <BlogLayout
          aside={
            <BlogTableOfContents items={tocItems} />
          }
        >
          <BlogArticle body={articleBody} />
        </BlogLayout>
      )}
    </main>
  );
}
