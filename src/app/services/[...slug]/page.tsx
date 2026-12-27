import { notFound, redirect } from "next/navigation";

import { client } from "@/sanity/lib/client";
import { servicePageQuery } from "@/sanity/lib/queries";

import SectionRenderer from "@/app/Components/service-components/SectionRenderer";

import type { ServicePage } from "@/types/servicePage";

type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;

  const currentSlug = slug[slug.length - 1];

  const page: ServicePage | null = await client.fetch(
    servicePageQuery,
    { slug: currentSlug }
  );

  if (!page) {
    notFound();
  }

  const correctUrl = `/services/${page.category}/${page.slug.current}`;

  const currentUrl = `/services/${slug.join("/")}`;

  if (currentUrl !== correctUrl) {
    redirect(correctUrl);
  }

  return (
    <main>
      <SectionRenderer sections={page.sections ?? []} />
    </main>
  );
}