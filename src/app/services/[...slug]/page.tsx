import { notFound } from "next/navigation";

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
  const { slug: segments } = await params;

  let category: string;
  let subcategory: string | undefined;
  let currentSlug: string;

  if (segments.length === 2) {
    // /services/accounting/service-slug
    [category, currentSlug] = segments;
  } else if (segments.length === 3) {
    // /services/tax/vat/service-slug
    [category, subcategory, currentSlug] = segments;
  } else {
    notFound();
  }

  const page: ServicePage | null = await client.fetch(
    servicePageQuery,
    { slug: currentSlug }
  );

  if (!page) {
    notFound();
  }

  // Validate category
  if (page.category !== category) {
    notFound();
  }

  // Validate subcategory
  if (page.subcategory !== subcategory) {
    notFound();
  }

  return (
    <main>
      <SectionRenderer sections={page.sections ?? []} />
    </main>
  );
}