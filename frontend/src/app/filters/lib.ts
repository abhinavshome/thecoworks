export const SITE_URL = "https://thecoworks.com";

export interface FilterParams {
  search: string;
  city: string;
  category_name: string;
  landmark: string;
  listing_type: string;
  tag_name: string;
}

export interface MediaItem {
  _id: string;
  title: string;
  slug: string;
  city: string;
  landmark: string;
  full_address: string;
  category_name: string | string[];
  tag_name?: string;
  listing_type?: string;
  images: (string | string[])[];
  costing?: number;
  rent?: string;
}

interface ApiResponse {
  success: boolean;
  count: number;
  data: MediaItem[];
}

export type RawSearchParams = Record<string, string | string[] | undefined>;

const LISTING_TYPE_LABELS: Record<string, string> = {
  coworking: "Coworking Spaces",
  office_space: "Office Spaces",
  managed_office: "Managed Offices",
};

function getSingleParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return (value[0] ?? "").trim();
  }
  return (value ?? "").trim();
}

function formatSlugLabel(value: string): string {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/** Normalize Next.js searchParams into clean string filter fields. */
export function normalizeFilterParams(raw: RawSearchParams): FilterParams {
  return {
    search: getSingleParam(raw.search),
    city: getSingleParam(raw.city),
    category_name: getSingleParam(raw.category_name),
    landmark: getSingleParam(raw.landmark),
    listing_type: getSingleParam(raw.listing_type),
    tag_name: getSingleParam(raw.tag_name),
  };
}

/** Build a stable query string omitting empty values for canonical URLs and React keys. */
export function buildCanonicalQueryString(params: FilterParams): string {
  const query = new URLSearchParams();
  const orderedKeys: (keyof FilterParams)[] = [
    "city",
    "listing_type",
    "category_name",
    "landmark",
    "tag_name",
    "search",
  ];

  for (const key of orderedKeys) {
    if (params[key]) {
      query.set(key, params[key]);
    }
  }
  return query.toString();
}

/** Fetch filtered listings on the server for SSR. */
export async function fetchFilteredListings(
  params: FilterParams,
): Promise<MediaItem[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) {
    console.error("NEXT_PUBLIC_BASE_URL is not configured.");
    return [];
  }

  const query = new URLSearchParams({
    search: params.search,
    city: params.city,
    category_name: params.category_name,
    landmark: params.landmark,
    listing_type: params.listing_type,
    tag_name: params.tag_name,
  });

  try {
    const response = await fetch(
      `${baseUrl}/filter-listings/filter?${query.toString()}`,
      { cache: "no-store" },
    );

    if (!response.ok) {
      console.error(
        `Failed to fetch filtered listings: ${response.status} ${response.statusText}`,
      );
      return [];
    }

    const result: ApiResponse = await response.json();
    if (result.success && Array.isArray(result.data)) {
      return result.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching filtered listings on server:", error);
    return [];
  }
}

/** Generate dynamic SEO metadata and page headings from active filter params. */
export function buildFiltersSeoCopy(params: FilterParams) {
  const typeLabel = params.listing_type
    ? LISTING_TYPE_LABELS[params.listing_type.toLowerCase()] ??
      formatSlugLabel(params.listing_type)
    : "Workspaces & Office Spaces";

  const subjectParts: string[] = [];
  if (params.tag_name) subjectParts.push(formatSlugLabel(params.tag_name));
  subjectParts.push(typeLabel);
  if (params.category_name) {
    subjectParts.push(`(${params.category_name})`);
  }

  const locationParts: string[] = [];
  if (params.landmark) locationParts.push(params.landmark);
  if (params.city) locationParts.push(params.city);

  const locationText =
    locationParts.length > 0 ? `in ${locationParts.join(", ")}` : "in India";

  const baseHeading = `${subjectParts.join(" ")} ${locationText}`;
  const heading = params.search
    ? `${baseHeading} — "${params.search}"`
    : baseHeading;

  const title = `${heading} | The Coworks`;

  const descriptionSubject = typeLabel.toLowerCase();
  const descriptionLocation =
    locationParts.length > 0 ? locationParts.join(", ") : "top Indian cities";
  const description = `Explore verified ${descriptionSubject} in ${descriptionLocation} on The Coworks. Compare prime locations, amenities, and flexible workspace options tailored to your team.`;

  const queryString = buildCanonicalQueryString(params);
  const canonicalUrl = queryString
    ? `${SITE_URL}/filters?${queryString}`
    : `${SITE_URL}/filters`;

  return {
    heading,
    subtitle: `Browse verified ${descriptionSubject} in ${descriptionLocation}.`,
    title,
    description,
    canonicalUrl,
  };
}

/** Build Schema.org ItemList JSON-LD for server-rendered search results. */
export function buildListingsJsonLd(
  listings: MediaItem[],
  heading: string,
  canonicalUrl: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    url: canonicalUrl,
    numberOfItems: listings.length,
    itemListElement: listings.map((item, index) => {
      const citySlug = (item.city || "india")
        .toLowerCase()
        .replace(/\s+/g, "-");
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${SITE_URL}/${citySlug}/${item.slug}`,
      };
    }),
  };
}
