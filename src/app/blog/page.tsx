import BlogCategoryFilter from "../Components/BlogCategoryFilter"
import { client } from "@/sanity/lib/client";
import { allBlogsQuery } from "@/sanity/lib/queries";

export default async function BlogPage() {
  const blogs = await client.fetch(allBlogsQuery);

  return (
    <main>
      {/* Your existing blog hero */}

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-30 lg:py-24">
        <BlogCategoryFilter blogs={blogs} />
      </section>
    </main>
  );
}