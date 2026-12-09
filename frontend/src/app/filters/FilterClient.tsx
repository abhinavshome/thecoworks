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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {heading}
        </h1>
        <div className="w-12 h-[3px] bg-[#3eb889] mt-2.5" />
        <p className="text-sm sm:text-base text-gray-600 mt-3">
          {subtitle}{" "}
          <span className="font-medium text-gray-800">
            ({filteredData.length}{" "}
            {filteredData.length === 1 ? "space" : "spaces"} available)
          </span>
        </p>
      </header>

      {/* Landmark Filter Tabs */}
      {initialData.length > 0 && mediaTabs.length > 1 && (
        <div className="flex gap-2 sm:gap-3 mb-6 overflow-x-auto whitespace-nowrap pb-1">
          {mediaTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-sm text-sm font-semibold transition border cursor-pointer ${
                activeTab === tab
                  ? "bg-[#3eb889] text-white border-[#3eb889]"
                  : "bg-white text-gray-700 border-gray-300 hover:border-[#3eb889] hover:text-[#3eb889]"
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
                className="group bg-white border border-gray-200 rounded-md shadow-sm hover:shadow-md hover:border-[#3eb889]/60 transition-all p-3 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48 overflow-hidden rounded-sm bg-gray-100">
                    <Link href={detailHref}>
                      <Image
                        src={imageSrc}
                        alt={item.title || "Workspace image"}
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                    </Link>
                  </div>

                  <h2 className="text-base font-semibold mt-3 text-gray-900">
                    <Link
                      href={detailHref}
                      className="hover:text-[#3eb889] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {[item.city, item.landmark].filter(Boolean).join(", ")}
                  </p>
                  <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                    {item.full_address}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                  <span className="text-gray-600 font-medium text-xs">
                    {categoryLabel}
                  </span>
                  <Link
                    href={detailHref}
                    className="bg-[#3eb889] text-white px-3.5 py-1.5 rounded-sm hover:bg-[#34a077] transition-colors text-xs font-semibold uppercase tracking-wide"
                  >
                    View more
                  </Link>
                </div>
              </article>
            );
          })
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p>No workspaces found matching your criteria.</p>
            {hasActiveFilters && (
              <Link
                href="/filters"
                className="inline-block mt-3 text-sm font-semibold text-[#3eb889] hover:text-[#34a077] underline"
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
