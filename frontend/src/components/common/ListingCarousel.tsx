"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from "lucide-react";

const url = process.env.NEXT_PUBLIC_BASE_URL;

export interface ListingCarouselItem {
  _id: string;
  title: string;
  slug: string;
  city: string;
  landmark: string;
  rent?: string | number;
  listing_type?: string;
  images?: (string | string[])[];
  image?: string;
}

interface ListingCarouselProps {
  title: string;
  subtitle?: string;
  tagName?: string;
  items?: ListingCarouselItem[];
  backgroundClass?: string;
  viewAllHref?: string;
}

const LISTING_TYPE_LABELS: Record<string, string> = {
  coworking: "Coworking Space",
  office_space: "Office Space",
  managed_office: "Managed Office",
};

function formatListingType(listingType?: string): string {
  if (!listingType) return "Workspace";
  return (
    LISTING_TYPE_LABELS[listingType.toLowerCase()] ||
    listingType.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

function resolveListingImage(item: ListingCarouselItem): string {
  if (item.image) return item.image;
  const first = item.images?.[0];
  if (Array.isArray(first)) {
    return first[0] || "/sliderImg/slider1.png";
  }
  return first || "/sliderImg/slider1.png";
}

/** Reusable horizontal listing carousel aligned with the marketplace design system. */
export default function ListingCarousel({
  title,
  subtitle,
  tagName,
  items,
  backgroundClass = "bg-white",
  viewAllHref,
}: ListingCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [fetchedItems, setFetchedItems] = useState<ListingCarouselItem[]>([]);

  const listings = items ?? fetchedItems;

  useEffect(() => {
    if (items || !tagName || !url) return;

    const fetchListings = async () => {
      try {
        const response = await axios.get(
          `${url}/filter-listings/filter?city=&tag_name=${encodeURIComponent(tagName)}&landmark=`,
        );
        if (response.data?.success && Array.isArray(response.data.data)) {
          setFetchedItems(response.data.data);
        }
      } catch (error) {
        console.error(`Error fetching ${tagName} listings:`, error);
      }
    };

    fetchListings();
  }, [items, tagName]);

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

  if (items && items.length === 0) return null;

  return (
    <section className={`w-full py-14 ${backgroundClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {title}
            </h2>
            <div className="w-12 h-[3px] bg-[#3eb889] mt-2.5" />
            {subtitle && (
              <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3eb889] hover:text-[#34a077] transition-colors shrink-0"
            >
              View all spaces
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="hidden md:flex items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-gray-700 border border-gray-200 rounded-full shadow-md hover:border-[#3eb889] hover:text-[#3eb889] transition-colors z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-gray-700 border border-gray-200 rounded-full shadow-md hover:border-[#3eb889] hover:text-[#3eb889] transition-colors z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide scroll-smooth pb-2"
          >
            <div className="flex gap-5 w-max">
              {listings.length > 0 ? (
                listings.map((option) => {
                  const detailHref = `/${(option.city || "india")
                    .toLowerCase()
                    .replace(/\s+/g, "-")}/${option.slug}`;
                  const typeLabel = formatListingType(option.listing_type);

                  return (
                    <article
                      key={option._id}
                      className="group w-[290px] sm:w-[310px] bg-white border border-gray-200 rounded-md shadow-sm hover:shadow-md hover:border-[#3eb889]/60 transition-all duration-200 overflow-hidden flex-shrink-0 flex flex-col justify-between"
                    >
                      <div>
                        <Link
                          href={detailHref}
                          className="block h-48 w-full relative overflow-hidden bg-gray-100"
                        >
                          <Image
                            src={resolveListingImage(option)}
                            alt={option.title}
                            fill
                            sizes="310px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {option.listing_type && (
                            <span className="absolute top-3 left-3 bg-white/95 text-gray-800 text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-sm shadow-sm">
                              {typeLabel}
                            </span>
                          )}
                        </Link>

                        <div className="p-4">
                          <h3 className="font-semibold text-base text-gray-900 line-clamp-1">
                            <Link
                              href={detailHref}
                              className="hover:text-[#3eb889] transition-colors"
                            >
                              {option.title}
                            </Link>
                          </h3>

                          <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1.5 line-clamp-1">
                            <MapPin className="w-3.5 h-3.5 text-[#3eb889] shrink-0" />
                            <span>
                              {[option.landmark, option.city]
                                .filter(Boolean)
                                .join(", ")}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between bg-gray-50/60">
                        {option.rent ? (
                          <p className="text-sm font-semibold text-gray-900">
                            ₹{option.rent}
                            <span className="text-xs font-normal text-gray-500">
                              /month
                            </span>
                          </p>
                        ) : (
                          <span className="text-xs font-medium text-gray-500">
                            On Request
                          </span>
                        )}

                        <Link
                          href={detailHref}
                          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#3eb889] hover:text-[#34a077] transition-colors"
                        >
                          Explore
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  );
                })
              ) : (
                <p className="text-gray-500 py-6 text-sm">
                  Loading curated workspaces...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
