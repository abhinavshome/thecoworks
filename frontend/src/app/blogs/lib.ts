import { cache } from "react";
import { SITE_URL } from "@/app/filters/lib";

export interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image: string;
  short_description?: string;
  description?: string;
  createdAt: string;
  updatedAt?: string;
  readTime?: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[] | string;
}

export interface BlogPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BlogListResult {
  data: BlogType[];
  pagination: BlogPagination;
}

export function stripHtml(value?: string): string {
  if (!value) return "";
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function parseMetaKeywords(
  keywords?: string[] | string,
): string[] | undefined {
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

/** Fetch paginated blogs on the server for SSR. */
export const fetchBlogs = cache(
  async (page = 1, limit = 9): Promise<BlogListResult> => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const fallback: BlogListResult = {
      data: [],
      pagination: { total: 0, page, limit, totalPages: 1 },
    };
    if (!baseUrl) return fallback;

    try {
      const response = await fetch(
        `${baseUrl}/blog-get?page=${page}&limit=${limit}`,
        { cache: "no-store" },
      );
      if (!response.ok) return fallback;

      const json = await response.json();
      if (json?.success && Array.isArray(json.data)) {
        return {
          data: json.data as BlogType[],
          pagination: {
            total: json.pagination?.total ?? json.data.length,
            page: json.pagination?.page ?? page,
            limit: json.pagination?.limit ?? limit,
            totalPages: json.pagination?.totalPages ?? 1,
          },
        };
      }
      return fallback;
    } catch (error) {
      console.error("Error fetching blogs on server:", error);
      return fallback;
    }
  },
);

/** Fetch a single blog post by slug on the server for SSR and metadata. */
export const fetchBlogBySlug = cache(
  async (slug: string): Promise<BlogType | null> => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl || !slug) return null;

    try {
      const response = await fetch(
        `${baseUrl}/blog-slug/${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      );
      if (!response.ok) return null;

      const json = await response.json();
      if (json?.success && json?.data) {
        return json.data as BlogType;
      }
      return null;
    } catch (error) {
      console.error("Error fetching blog on server:", error);
      return null;
    }
  },
);

/** Build Schema.org CollectionPage/ItemList + BreadcrumbList JSON-LD for /blogs. */
export function buildBlogsListJsonLd(
  blogs: BlogType[],
  canonicalUrl: string,
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: "The Coworks Blogs",
        description:
          "Explore insights, stories, and updates about coworking spaces, managed offices, and commercial real estate in India.",
        url: canonicalUrl,
        publisher: {
          "@type": "Organization",
          name: "The Coworks",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
          },
        },
        blogPost: blogs.map((blog) => ({
          "@type": "BlogPosting",
          headline: blog.title,
          url: `${SITE_URL}/blogs/${blog.slug}`,
          ...(blog.image ? { image: blog.image } : {}),
          datePublished: blog.createdAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blogs",
            item: `${SITE_URL}/blogs`,
          },
        ],
      },
    ],
  };
}

/** Build Schema.org BlogPosting + BreadcrumbList JSON-LD for a single blog post. */
export function buildBlogPostJsonLd(blog: BlogType, canonicalUrl: string) {
  const description = stripHtml(blog.meta_description || blog.short_description);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: blog.title,
        ...(description ? { description } : {}),
        ...(blog.image ? { image: [blog.image] } : {}),
        datePublished: blog.createdAt,
        dateModified: blog.updatedAt || blog.createdAt,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@type": "Organization",
          name: "The Coworks",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "The Coworks",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.png`,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blogs",
            item: `${SITE_URL}/blogs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}
