import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section1 from "@/components/details/Section1/Section1";
import Section2 from "@/components/details/Section2/Section2";
import TrackRecentlyViewed from "@/components/details/TrackRecentlyViewed";
import {
  buildListingJsonLd,
  buildListingSeo,
  fetchListingBySlug,
  formatTypeLabel,
  getFirstListingImage,
} from "./lib";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{
    city: string;
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { city, slug } = await params;
  const listing = await fetchListingBySlug(slug);

  if (!listing) {
    return {
      title: "Listing Not Found | The Coworks",
      description: "The requested workspace listing could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const seo = buildListingSeo(listing, city);

  return {
    title: seo.title,
    description: seo.description,
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonicalUrl,
      siteName: "The Coworks",
      type: "website",
      ...(seo.image ? { images: [{ url: seo.image, alt: listing.title }] } : {}),
    },
    twitter: {
      card: seo.image ? "summary_large_image" : "summary",
      title: seo.title,
      description: seo.description,
      ...(seo.image ? { images: [seo.image] } : {}),
    },
  };
}

export default async function ListingDetailPage({ params }: PageProps) {
  const { city, slug } = await params;
  const listingData = await fetchListingBySlug(slug);

  if (!listingData) {
    notFound();
  }

  const seo = buildListingSeo(listingData, city);
  const jsonLd = buildListingJsonLd(listingData, seo.canonicalUrl);
  const typeLabel = formatTypeLabel(listingData.listing_type);
  const cityLabel = listingData.city ?? city;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <TrackRecentlyViewed
        listing={{
          _id: listingData._id ?? "",
          title: listingData.title ?? "",
          slug: listingData.slug ?? slug,
          city: listingData.city ?? city,
          landmark: listingData.landmark ?? "",
          image: getFirstListingImage(listingData) ?? "",
          rent: listingData.rent ?? "",
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-gray-500 mb-5"
      >
        <Link href="/" className="hover:text-gray-900 transition-colors">
          Home
        </Link>
        {typeLabel && listingData.listing_type ? (
          <>
            <span aria-hidden="true" className="text-gray-400">
              /
            </span>
            <Link
              href={`/filters?listing_type=${encodeURIComponent(listingData.listing_type)}`}
              className="hover:text-gray-900 transition-colors"
            >
              {typeLabel}
            </Link>
          </>
        ) : (
          cityLabel && (
            <>
              <span aria-hidden="true" className="text-gray-400">
                /
              </span>
              <Link
                href={`/filters?city=${encodeURIComponent(cityLabel)}`}
                className="hover:text-gray-900 transition-colors capitalize"
              >
                {cityLabel}
              </Link>
            </>
          )
        )}
        {listingData.title && (
          <>
            <span aria-hidden="true" className="text-gray-400">
              /
            </span>
            <span className="text-gray-800 truncate max-w-xs sm:max-w-md">
              {listingData.title}
            </span>
          </>
        )}
      </nav>

      <Section1 data={listingData} />
      <Section2 data={listingData} />
    </div>
  );
}
