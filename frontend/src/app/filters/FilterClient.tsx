"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MediaItem } from "./lib";

interface FilterClientProps {
  initialData: MediaItem[];
  heading: string;
  subtitle: string;
  hasActiveFilters: boolean;
}

function getListingImage(images?: (string | string[])[]): string {
  const first = images?.[0];
  if (Array.isArray(first)) {
    return first[0] || "/sliderImg/slider1.png";
  }
  return first || "/sliderImg/slider1.png";
}

function formatCategory(categoryName: string | string[]): string {
  if (Array.isArray(categoryName)) {
    return categoryName.filter(Boolean).join(", ");
  }
  return categoryName || "";
}

export default function FilterClient({
  initialData,
  heading,
  subtitle,
  hasActiveFilters,
}: FilterClientProps) {
  const [activeTab, setActiveTab] = useState<string>("All");

  const mediaTabs = useMemo(() => {
    const landmarks = Array.from(
      new Set(initialData.map((item) => item.landmark).filter(Boolean)),
    );
    return ["All", ...landmarks];
  }, [initialData]);

  const filteredData = useMemo(
    () =>
      activeTab === "All"
        ? initialData
        : initialData.filter((item) => item.landmark === activeTab),
    [activeTab, initialData],
  );

  return (
    <section className="p-4 sm:p-6 md:mx-12">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {heading}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-1">
          {subtitle}{" "}
          <span className="font-medium text-gray-800">
            ({filteredData.length}{" "}
            {filteredData.length === 1 ? "space" : "spaces"} available)
          </span>
        </p>
      </header>

      {/* Landmark Filter Tabs */}
      {initialData.length > 0 && mediaTabs.length > 1 && (
        <div className="flex gap-2 sm:gap-3 mb-6 overflow-x-auto whitespace-nowrap">
          {mediaTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-2xl text-sm font-semibold transition border-2 cursor-pointer ${
                activeTab === tab
                  ? "bg-gray-800 text-white border-black font-bold"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((item) => {
            const citySlug = (item.city || "india")
              .toLowerCase()
              .replace(/\s+/g, "-");
            const detailHref = `/${citySlug}/${item.slug}`;
            const imageSrc = getListingImage(item.images);
            const categoryLabel = formatCategory(item.category_name);

            return (
              <article
                key={item._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48">
                    <Link href={detailHref}>
                      <Image
                        src={imageSrc}
                        alt={item.title || "Workspace image"}
                        className="rounded-lg object-cover"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    </Link>
                  </div>

                  <h2 className="text-md font-semibold mt-3 text-gray-800">
                    <Link href={detailHref} className="hover:underline">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {[item.city, item.landmark].filter(Boolean).join(", ")}
                  </p>
                  <p className="text-gray-700 text-sm mb-2">
                    {item.full_address}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-gray-600 font-semibold text-sm">
                    {categoryLabel}
                  </span>
                  <Link
                    href={detailHref}
                    className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-sm"
                  >
                    View more
                  </Link>
                </div>
              </article>
            );
          })
        ) : (
          <div className="col-span-full text-center py-10 text-gray-500">
            <p>No workspaces found matching your criteria.</p>
            {hasActiveFilters && (
              <Link
                href="/filters"
                className="inline-block mt-3 text-sm font-semibold text-gray-800 underline hover:text-blue-700"
              >
                View all workspaces
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
