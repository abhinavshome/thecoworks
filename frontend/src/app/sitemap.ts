import type { MetadataRoute } from "next";
import { slugifyCity, type ListingData } from "./[city]/[slug]/lib";
import type { BlogType } from "./blogs/lib";
import { SITE_URL } from "./filters/lib";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getNow() {
  return new Date().toISOString();
}

function getStaticPages(): MetadataRoute.Sitemap {
  const now = getNow();

  return [
    { url: `${SITE_URL}/`, lastModified: now },
    { url: `${SITE_URL}/about-us`, lastModified: now },
    { url: `${SITE_URL}/contact-us`, lastModified: now },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now },
    { url: `${SITE_URL}/terms-and-condition`, lastModified: now },
    { url: `${SITE_URL}/blogs`, lastModified: now },
    { url: `${SITE_URL}/list-your-space`, lastModified: now },
    { url: `${SITE_URL}/stamp-duty-cal`, lastModified: now },
  ];
}

function getFilterPages(): MetadataRoute.Sitemap {
  const now = getNow();
  const cities = ["Noida", "Delhi", "Gurgaon", "Greater Noida"];
  const types = ["coworking", "office_space", "managed_office"];
  const entries: MetadataRoute.Sitemap = [];

  for (const city of cities) {
    for (const type of types) {
      entries.push({
        url: `${SITE_URL}/filters?city=${encodeURIComponent(city)}&listing_type=${type}`,
        lastModified: now,
      });
    }
  }

  return entries;
}

async function fetchAllPages<T>(endpoint: string, limit = 100): Promise<T[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) return [];

  const allItems: T[] = [];
  let page = 1;
  let totalPages = 1;

  try {
    do {
      const response = await fetch(
        `${baseUrl}${endpoint}?page=${page}&limit=${limit}`,
        { cache: "no-store" },
      );
      if (!response.ok) break;

      const json = await response.json();
      if (!json?.success || !Array.isArray(json.data)) break;

      allItems.push(...(json.data as T[]));
      totalPages = json.pagination?.totalPages ?? 1;
      page += 1;
    } while (page <= totalPages && page <= 100);
  } catch (error) {
    console.error(`Error fetching ${endpoint} for sitemap:`, error);
  }

  return allItems;
}

async function getListingPages(): Promise<MetadataRoute.Sitemap> {
  const listings = await fetchAllPages<ListingData>("/listing-get");
  const now = getNow();

  return listings
    .filter((listing) => {
      if (!listing.slug) return false;
      if (listing.status === undefined || listing.status === null) return true;
      return String(listing.status) === "1";
    })
    .map((listing) => ({
      url: `${SITE_URL}/${slugifyCity(listing.city)}/${listing.slug}`,
      lastModified:
        typeof listing.updatedAt === "string" ? listing.updatedAt : now,
    }));
}

async function getBlogPages(): Promise<MetadataRoute.Sitemap> {
  const blogs = await fetchAllPages<BlogType>("/blog-get");
  const now = getNow();

  return blogs
    .filter((blog) => Boolean(blog.slug))
    .map((blog) => ({
      url: `${SITE_URL}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt || blog.createdAt || now,
    }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listingPages, blogPages] = await Promise.all([
    getListingPages(),
    getBlogPages(),
  ]);

  return [
    ...getStaticPages(),
    ...getFilterPages(),
    ...listingPages,
    ...blogPages,
  ];
}
