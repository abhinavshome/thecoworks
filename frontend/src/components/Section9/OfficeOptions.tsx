"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  getRecentlyViewed,
  type RecentlyViewedProperty,
} from "@/utils/recentlyViewed";

export default function OfficeOptions() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [recentlyViewed, setRecentlyViewed] = useState<
    RecentlyViewedProperty[]
  >([]);

  useEffect(() => {
    setRecentlyViewed(getRecentlyViewed());
  }, []);

  const scroll = (direction: "left" | "right") => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 340;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (recentlyViewed.length === 0) return null;

  return (
    <section className="w-full px-4 py-12 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Recently Viewed Properties
        </h2>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white text-black shadow-md p-2 rounded-full z-10 hidden md:block"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white  text-black shadow-md p-2 rounded-full z-10 hidden md:block"
        >
          <FaChevronRight />
        </button>

        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide scroll-smooth"
        >
          <div className="flex gap-4 w-max px-1 md:px-4">
            {recentlyViewed.map((property) => {
              const href = `/${property.city
                ?.toLowerCase()
                .replace(/\s+/g, "-")}/${property.slug}`;

              return (
                <Link
                  key={property._id}
                  href={href}
                  className="min-w-[280px] sm:min-w-[300px] md:min-w-[320px] lg:min-w-[340px] max-w-[340px] bg-white rounded-lg shadow-md overflow-hidden flex-shrink-0"
                >
                  <div className="h-48 w-full relative bg-gray-100">
                    {property.image && (
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 text-left">
                    <h3 className="font-semibold text-md text-gray-800">
                      {property.title}
                    </h3>

                    <p className="text-sm text-gray-700">
                      {property.landmark}, {property.city}
                    </p>

                    {property.rent && (
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Rent:</span> ₹
                        {property.rent}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
