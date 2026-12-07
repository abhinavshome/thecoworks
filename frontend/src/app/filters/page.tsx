import React from "react";
import type { Metadata } from "next";
import FilterClient from "./FilterClient";
import {
  buildCanonicalQueryString,
  buildFiltersSeoCopy,
  buildListingsJsonLd,
  fetchFilteredListings,
  normalizeFilterParams,
  type RawSearchParams,
} from "./lib";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = normalizeFilterParams(await searchParams);
  const seo = buildFiltersSeoCopy(params);

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonicalUrl,
      siteName: "The Coworks",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function FiltersPage({ searchParams }: PageProps) {
  const params = normalizeFilterParams(await searchParams);
  const listings = await fetchFilteredListings(params);
  const seo = buildFiltersSeoCopy(params);
  const queryKey = buildCanonicalQueryString(params) || "all";
  const jsonLd = buildListingsJsonLd(listings, seo.heading, seo.canonicalUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FilterClient
        key={queryKey}
        initialData={listings}
        heading={seo.heading}
        subtitle={seo.subtitle}
        hasActiveFilters={queryKey !== "all"}
      />
    </>
  );
}
