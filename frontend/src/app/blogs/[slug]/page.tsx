"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Poppins } from "next/font/google";
import Head from "next/head";
import Link from "next/link";

const poppins = Poppins({ weight: ["400", "500", "700"], subsets: ["latin"] });

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image: string;
  short_description: string;
  description: string;
  createdAt: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[];
}

const url = process.env.NEXT_PUBLIC_BASE_URL;

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const [data, setData] = useState<BlogType | null>(null);
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogType[]>([]);

  // Fetch single blog by slug
  useEffect(() => {
    if (!slug) return;
    axios
      .get(`${url}/blog-slug/${slug}`)
      .then((res) => {
        if (res.data.success) {
          setData(res.data.data);
        }
      })
      .catch((err) => console.log("Fetch Error:", err))
      .finally(() => setLoading(false));
  }, [slug]);

  // Fetch all blogs for right sidebar
  useEffect(() => {
    axios
      .get(`${url}/blog-get?page=1&limit=10`)
      .then((res) => {
        if (res.data.success) {
          setBlogs(res.data.data);
        }
      })
      .catch((err) => console.log("Blog List Fetch Error:", err));
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
  }

  if (!data) {
    return (
      <h2 className="text-center text-xl text-gray-700 mt-10">
        Blog not found
      </h2>
    );
  }

  return (
    <>
      <Head>
        <title>{data.meta_title || data.title}</title>
        <meta
          name="description"
          content={data.meta_description || data.short_description}
        />
        {data.meta_keywords && (
          <meta name="keywords" content={data.meta_keywords.join(", ")} />
        )}
      </Head>

      <div className="py-10 px-4 md:px-12 xl:max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Blog Content */}
        <div className="lg:col-span-2">
          {/* Title */}
          <h1
            className={`${poppins.className} text-3xl md:text-4xl font-bold text-gray-800 mb-4`}
          >
            {data.title}
          </h1>

          {/* Short Description */}
          {data.short_description && (
            <p
              className="text-lg text-gray-600 mb-6"
              dangerouslySetInnerHTML={{ __html: data.short_description }}
            ></p>
          )}

          {/* Image */}
          <img
            src={data.image}
            alt={data.title}
            className="w-full max-w-5xl h-[350px] object-cover rounded-xl shadow-lg mb-8"
          />

          {/* Date */}
          <p className="text-sm text-gray-500 mb-6">
            {new Date(data.createdAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>

          {/* Description */}
          {data.description && (
            <div
              className="prose max-w-none prose-blue text-black"
              dangerouslySetInnerHTML={{ __html: data.description }}
            ></div>
          )}
        </div>

        {/* Right: Blog List */}
        {/* Right: Blog List */}
        <div className="lg:col-span-1">
          <div className="sticky top-12">
            {" "}
            {/* 👈 Keeps sidebar fixed */}
            <h3 className="text-2xl font-bold text-gray-800 mb-4 tracking-wide">
              Latest Blogs
            </h3>
            <div className="flex flex-col gap-4">
              {blogs.length > 0 ? (
                blogs.map((blog) => (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={blog._id}
                    className="bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-300 p-3 flex gap-3 items-start"
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800 leading-snug">
                        {blog.title.length > 50
                          ? blog.title.slice(0, 50) + "..."
                          : blog.title}
                      </h4>
                      <p className="text-xs text-gray-700 mt-1">
                        {new Date(blog.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No blogs available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
