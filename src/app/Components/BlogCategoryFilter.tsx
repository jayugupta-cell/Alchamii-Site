"use client";

import { useState } from "react";
import { blogCategories } from "@/data/blogCategories";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";

type Blog = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  category: string;
  featureImage?: string;
  featureImageAlt?: string;
};

export default function BlogCategoryFilter({
  blogs,
}: {
  blogs: Blog[];
}) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredBlogs =
    activeCategory === "all"
      ? blogs
      : blogs.filter(
          (blog) => blog.category === activeCategory
        );

  return (
    <section>
      {/* Category Filter */}

      <div className="flex flex-wrap gap-3">
        {blogCategories.map((category) => (
          <button
            key={category.value}
            onClick={() => setActiveCategory(category.value)}
            className={`rounded-full border px-5 py-2 text-sm transition-all duration-300 ${
              activeCategory === category.value
                ? "bg-ink text-white border-ink"
                : "border-border text-ink hover:bg-mist"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Blog Grid */}

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map((blog) => (
          <article key={blog._id}>
            {blog.featureImage && (
                <Link href={`/blog/${blog.slug.current}`}>
                
             <div className="relative w-full aspect-4/3">
  <Image
    src={urlFor(blog.featureImage).width(1200).url()}
    alt={blog.featureImageAlt || blog.title}
    fill
    sizes="(max-width: 768px) 100vw,
           (max-width: 1024px) 50vw,
           33vw"
    className="object-cover"
  />
</div>
</Link>
            )}

            <p className="mt-4 text-sm text-gray-500">
              {blogCategories.find(
                (cat) => cat.value === blog.category
              )?.label}
            </p>
                  <Link href={`/blog/${blog.slug.current}`}>
            <h2 className="mt-2 text-xl font-semibold">
              {blog.title}
            </h2>
            </Link>
          </article>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <p className="mt-10 text-center text-gray-500">
          No articles found in this category.
        </p>
      )}
    </section>
  );
}