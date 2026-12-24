import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/app/filters/lib";
import {
  buildBlogPostJsonLd,
  fetchBlogBySlug,
  fetchBlogs,
  parseMetaKeywords,
  stripHtml,
} from "../lib";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | The Coworks",
      description: "The requested blog post could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const title = blog.meta_title?.trim() || `${blog.title} | The Coworks`;
  const rawDescription =
    blog.meta_description?.trim() ||
    stripHtml(blog.short_description) ||
    stripHtml(blog.description);
  const description =
    rawDescription.length > 160
      ? `${rawDescription.slice(0, 157).trimEnd()}...`
      : rawDescription;
  const keywords = parseMetaKeywords(blog.meta_keywords);
  const canonicalUrl = `${SITE_URL}/blogs/${blog.slug}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "The Coworks",
      type: "article",
      publishedTime: blog.createdAt,
      modifiedTime: blog.updatedAt || blog.createdAt,
      ...(blog.image ? { images: [{ url: blog.image, alt: blog.title }] } : {}),
    },
    twitter: {
      card: blog.image ? "summary_large_image" : "summary",
      title,
      description,
      ...(blog.image ? { images: [blog.image] } : {}),
    },
  };
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const [data, latestResult] = await Promise.all([
    fetchBlogBySlug(slug),
    fetchBlogs(1, 10),
  ]);

  if (!data) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blogs/${data.slug}`;
  const jsonLd = buildBlogPostJsonLd(data, canonicalUrl);
  const latestBlogs = latestResult.data.filter(
    (blog) => blog.slug !== data.slug,
  );

  return (
    <div className="py-10 px-4 md:px-12 xl:max-w-[1500px] mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-gray-500 mb-6"
      >
        <Link href="/" className="hover:text-gray-900 transition-colors">
          Home
        </Link>
        <span aria-hidden="true" className="text-gray-400">
          /
        </span>
        <Link href="/blogs" className="hover:text-gray-900 transition-colors">
          Blogs
        </Link>
        <span aria-hidden="true" className="text-gray-400">
          /
        </span>
        <span className="text-gray-800 truncate max-w-xs sm:max-w-md">
          {data.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Blog Content */}
        <article className="lg:col-span-2">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {data.title}
          </h1>

          {/* Short Description */}
          {data.short_description && (
            <div
              className="text-lg text-gray-600 mb-6"
              dangerouslySetInnerHTML={{ __html: data.short_description }}
            />
          )}

          {/* Image */}
          <img
            src={data.image}
            alt={data.title}
            className="w-full max-w-5xl h-[350px] object-cover rounded-xl shadow-lg mb-8"
          />

          {/* Date */}
          <p className="text-sm text-gray-500 mb-6">
            <time dateTime={data.createdAt}>
              {new Date(data.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </time>
          </p>

          {/* Description */}
          {data.description && (
            <div
              className="prose max-w-none prose-blue text-black"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )}
        </article>

        {/* Right: Blog List */}
        <aside className="lg:col-span-1">
          <div className="sticky top-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 tracking-wide">
              Latest Blogs
            </h2>
            <div className="flex flex-col gap-4">
              {latestBlogs.length > 0 ? (
                latestBlogs.map((blog) => (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={blog._id}
                    className="bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-300 p-3 flex gap-3 items-start"
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                      className="w-20 h-20 object-cover rounded-md shrink-0"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-gray-800 leading-snug">
                        {blog.title.length > 50
                          ? blog.title.slice(0, 50) + "..."
                          : blog.title}
                      </h3>
                      <p className="text-xs text-gray-700 mt-1">
                        <time dateTime={blog.createdAt}>
                          {new Date(blog.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </time>
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No blogs available</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
