"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react"; // for icons

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image: string;
  short_description: string;
  description: string;
  createdAt: string;
  readTime?: string; // optional
}

const url = process.env.NEXT_PUBLIC_BASE_URL;

const Page: React.FC = () => {
  const [data, setData] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 9;

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${url}/blog-get?page=${page}&limit=${limit}`)
      .then((res) => {
        if (res.data.success) {
          setData(res.data.data);
          setTotalPages(res.data.pagination?.totalPages || 1);
        }
      })
      .catch((err) => console.log("Fetch Error:", err))
      .finally(() => setLoading(false));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  return (
    <div className="py-10 px-4 md:px-24 xl:max-w-[1500px] mx-auto">
      <h2 className="text-4xl font-bold text-center text-gray-800 tracking-wide mb-2">
        The Coworks Blogs
      </h2>
      <p className="text-center text-gray-600 text-md md:text-md mb-10">
    Explore insights, stories, and updates from the world of The Coworks — <span className="font-semibold">Innovate · Inspire · Impact</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <p className="col-span-3 text-center py-10">Loading...</p>
        ) : data.length > 0 ? (
          data.map((item) => (
            <Link href={`/blogs/${item.slug}`} key={item._id}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer h-[440px] flex flex-col">
                {/* Blog Image */}
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Blog Content */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Date & Read Time */}
                  <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <CalendarDays size={16} />
                      {new Date(item.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      {item.readTime || "5 min read"}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm text-gray-600 line-clamp-3 flex-1">
                    {item.short_description}
                  </p>

                  {/* Read More Button */}
                  <div className="mt-4">
                    <span className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow hover:opacity-90 transition">
                      Read More →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <h2 className="text-xl text-center text-gray-700 font-medium col-span-3">
            No Blogs Available
          </h2>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center mt-10 gap-2">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded font-medium ${
                page === i + 1
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Page;
