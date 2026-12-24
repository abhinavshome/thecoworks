import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { SITE_URL } from "@/app/filters/lib";
import { buildBlogsListJsonLd, fetchBlogs, stripHtml } from "./lib";

export const dynamic = "force-dynamic";

const PAGE_LIMIT = 9;

interface PageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

function parsePage(rawPage?: string | string[]): number {
  const value = Array.isArray(rawPage) ? rawPage[0] : rawPage;
  const parsed = Number.parseInt(value ?? "1", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function getPageHref(pageNumber: number): string {
  return pageNumber <= 1 ? "/blogs" : `/blogs?page=${pageNumber}`;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { page: rawPage } = await searchParams;
  const page = parsePage(rawPage);
  const title =
    page > 1
      ? `The Coworks Blogs - Page ${page} | Workspace Insights & Updates`
      : "The Coworks Blogs | Workspace Insights, Tips & Industry Updates";
  const description =
    "Explore insights, guides, and industry updates on coworking spaces, managed offices, and commercial real estate in India from The Coworks.";
  const canonicalUrl =
    page > 1 ? `${SITE_URL}/blogs?page=${page}` : `${SITE_URL}/blogs`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "The Coworks",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BlogsPage({ searchParams }: PageProps) {
  const { page: rawPage } = await searchParams;
  const page = parsePage(rawPage);
  const { data, pagination } = await fetchBlogs(page, PAGE_LIMIT);
  const totalPages = pagination.totalPages || 1;
  const canonicalUrl =
    page > 1 ? `${SITE_URL}/blogs?page=${page}` : `${SITE_URL}/blogs`;
  const jsonLd = buildBlogsListJsonLd(data, canonicalUrl);

  return (
    <div className="py-10 px-4 md:px-24 xl:max-w-[1500px] mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <h1 className="text-4xl font-bold text-center text-gray-800 tracking-wide mb-2">
        The Coworks Blogs
      </h1>
      <p className="text-center text-gray-600 text-md md:text-md mb-10">
        Explore insights, stories, and updates from the world of The Coworks —{" "}
        <span className="font-semibold">Innovate · Inspire · Impact</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.length > 0 ? (
          data.map((item) => {
            const excerpt = stripHtml(item.short_description);
            return (
              <article
                key={item._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 h-[440px] flex flex-col"
              >
                <Link
                  href={`/blogs/${item.slug}`}
                  className="flex flex-col h-full"
                >
                  {/* Blog Image */}
                  <div className="h-48 w-full overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Blog Content */}
                  <div className="flex flex-col flex-1 p-5">
                    {/* Date & Read Time */}
                    <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                      <time
                        dateTime={item.createdAt}
                        className="flex items-center gap-1"
                      >
                        <CalendarDays size={16} />
                        {new Date(item.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        {item.readTime || "5 min read"}
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {item.title}
                    </h2>

                    {/* Short Description */}
                    <p className="text-sm text-gray-600 line-clamp-3 flex-1">
                      {excerpt}
                    </p>

                    {/* Read More CTA */}
                    <div className="mt-4">
                      <span className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow hover:opacity-90 transition">
                        Read More →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })
        ) : (
          <h2 className="text-xl text-center text-gray-700 font-medium col-span-3">
            No Blogs Available
          </h2>
        )}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-wrap justify-center mt-10 gap-2"
        >
          {page > 1 ? (
            <Link
              href={getPageHref(page - 1)}
              rel="prev"
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded"
            >
              Prev
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded opacity-50"
            >
              Prev
            </span>
          )}

          {Array.from({ length: totalPages }, (_, i) => {
            const pageNum = i + 1;
            const isActive = page === pageNum;
            return (
              <Link
                key={pageNum}
                href={getPageHref(pageNum)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1 rounded font-medium ${
                  isActive
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {pageNum}
              </Link>
            );
          })}

          {page < totalPages ? (
            <Link
              href={getPageHref(page + 1)}
              rel="next"
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded"
            >
              Next
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded opacity-50"
            >
              Next
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
