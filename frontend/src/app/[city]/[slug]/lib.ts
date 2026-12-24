import { cache } from "react";
import { SITE_URL } from "@/app/filters/lib";

export interface ListingData {
  _id?: string;
  title?: string;
  slug?: string;
  city?: string;
  landmark?: string;
  full_address?: string;
  category_name?: string[] | string;
  tag_name?: string;
  listing_type?: string;
  space_type?: string;
  building_name?: string;
  rent?: string | number;
  description?: string;
  images?: (string | string[])[];
  amenities?: (string | string[])[];
  meta_title?: string;
  meta_keywords?: string[] | string;
  meta_description?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export const LISTING_TYPE_LABEL: Record<string, string> = {
  coworking: "Coworking",
  managed_office: "Managed Office",
  office_space: "Office Space",
};

export function formatTypeLabel(listingType?: string): string | null {
  if (!listingType) return null;
  return (
    LISTING_TYPE_LABEL[listingType.toLowerCase()] ??
    listingType.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export function slugifyCity(city?: string): string {
  if (!city) return "india";
  return city
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export function stripHtml(value?: string): string {
  if (!value) return "";
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function getFirstListingImage(listing: ListingData): string | undefined {
  if (!Array.isArray(listing.images)) return undefined;
  const flat = listing.images.flat().filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return flat[0];
}

export function getAllListingImages(listing: ListingData): string[] {
  if (!Array.isArray(listing.images)) return [];
  return listing.images
    .flat()
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function parseKeywords(keywords?: string[] | string): string[] | undefined {
  if (Array.isArray(keywords)) {
    const cleaned = keywords.map((k) => String(k).trim()).filter(Boolean);
    return cleaned.length > 0 ? cleaned : undefined;
  }
  if (typeof keywords === "string" && keywords.trim()) {
    const cleaned = keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    return cleaned.length > 0 ? cleaned : undefined;
  }
  return undefined;
}

function parseNumericRent(rent?: string | number): number | undefined {
  if (rent === undefined || rent === null) return undefined;
  const cleaned = String(rent).replace(/[₹,\s]/g, "");
  if (/^\d+(\.\d+)?$/.test(cleaned)) {
    const num = Number(cleaned);
    return Number.isFinite(num) && num > 0 ? num : undefined;
  }
  return undefined;
}

/** Fetch a single listing by slug on the server for SSR and metadata generation. */
export const fetchListingBySlug = cache(
  async (slug: string): Promise<ListingData | null> => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl || !slug) return null;

    try {
      const response = await fetch(
        `${baseUrl}/listingslug/${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      );
      if (!response.ok) return null;

      const json = await response.json();
      if (json?.success && json?.data) {
        return json.data as ListingData;
      }
      return null;
    } catch (error) {
      console.error("Error fetching listing on server:", error);
      return null;
    }
  },
);

/** Build dynamic SEO metadata for a property detail page. */
export function buildListingSeo(listing: ListingData, fallbackCity?: string) {
  const typeLabel = formatTypeLabel(listing.listing_type);
  const city = listing.city?.trim() || fallbackCity || "India";
  const citySlug = slugifyCity(listing.city || fallbackCity);
  const locationParts = [listing.landmark?.trim(), listing.city?.trim()].filter(
    Boolean,
  );
  const locationText =
    locationParts.length > 0 ? locationParts.join(", ") : city;

  const defaultTitle = [
    listing.title?.trim() || "Workspace",
    typeLabel ? `- ${typeLabel}` : "",
    locationText ? `in ${locationText}` : "",
    "| The Coworks",
  ]
    .filter(Boolean)
    .join(" ");

  const title = listing.meta_title?.trim() || defaultTitle;

  const rawDescription =
    listing.meta_description?.trim() ||
    stripHtml(listing.description) ||
    `Explore ${listing.title || "this workspace"}${typeLabel ? `, a ${typeLabel.toLowerCase()}` : ""} in ${locationText}. Check photos, amenities, specifications, and starting rent on The Coworks.`;

  const description =
    rawDescription.length > 160
      ? `${rawDescription.slice(0, 157).trimEnd()}...`
      : rawDescription;

  const canonicalUrl = `${SITE_URL}/${citySlug}/${listing.slug}`;
  const keywords = parseKeywords(listing.meta_keywords);
  const image = getFirstListingImage(listing);

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    image,
    citySlug,
  };
}

/** Build Schema.org RealEstateListing and BreadcrumbList JSON-LD for a listing page. */
export function buildListingJsonLd(
  listing: ListingData,
  canonicalUrl: string,
) {
  const typeLabel = formatTypeLabel(listing.listing_type);
  const images = getAllListingImages(listing);
  const numericRent = parseNumericRent(listing.rent);
  const description = stripHtml(listing.meta_description || listing.description);

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
  ];

  if (typeLabel && listing.listing_type) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: typeLabel,
      item: `${SITE_URL}/filters?listing_type=${encodeURIComponent(listing.listing_type)}`,
    });
  } else if (listing.city) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: listing.city,
      item: `${SITE_URL}/filters?city=${encodeURIComponent(listing.city)}`,
    });
  }

  breadcrumbItems.push({
    "@type": "ListItem",
    position: breadcrumbItems.length + 1,
    name: listing.title || "Listing",
    item: canonicalUrl,
  });

  const listingNode: Record<string, unknown> = {
    "@type": "RealEstateListing",
    "@id": `${canonicalUrl}#listing`,
    name: listing.title,
    url: canonicalUrl,
    ...(description ? { description } : {}),
    ...(images.length > 0 ? { image: images } : {}),
    ...(listing.full_address || listing.city || listing.landmark
      ? {
          contentLocation: {
            "@type": "Place",
            name: listing.building_name || listing.title,
            address: {
              "@type": "PostalAddress",
              ...(listing.full_address
                ? { streetAddress: listing.full_address }
                : listing.landmark
                  ? { streetAddress: listing.landmark }
                  : {}),
              ...(listing.city ? { addressLocality: listing.city } : {}),
              addressCountry: "IN",
            },
          },
        }
      : {}),
    ...(numericRent !== undefined
      ? {
          offers: {
            "@type": "Offer",
            price: numericRent,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      listingNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
    ],
  };
}
