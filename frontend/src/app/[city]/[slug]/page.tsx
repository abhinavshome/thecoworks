"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Section1 from "../../../components/details/Section1/Section1";
import Section2 from "@/components/details/Section2/Section2";
import { addRecentlyViewed } from "@/utils/recentlyViewed";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const listingTypeLabel: Record<string, string> = {
  coworking: "Coworking",
  managed_office: "Managed Office",
  office_space: "Office Space",
};

const formatTypeLabel = (listingType?: string) => {
  if (!listingType) return null;
  return (
    listingTypeLabel[listingType.toLowerCase()] ??
    listingType.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
};

const Page = () => {
  const [listingData, setListingData] = useState<any>(null);
  const params = useParams();
  const slug = params?.slug as string;
  const city = params?.city as string;

  useEffect(() => {
    if (slug) {
      fetch(`${url}/listingslug/${slug}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.success) {
            setListingData(json.data);
            addRecentlyViewed({
              _id: json.data._id,
              title: json.data.title,
              slug: json.data.slug,
              city: json.data.city,
              landmark: json.data.landmark,
              image: json.data.images?.[0]?.[0] ?? "",
              rent: json.data.rent,
            });
          }
        })
        .catch((err) => console.error("Error fetching listing:", err));
    }
  }, [slug]);

  const typeLabel = formatTypeLabel(listingData?.listing_type);

  const cityLabel = listingData?.city ?? city;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-gray-500 mb-5"
      >
        <Link href="/" className="hover:text-gray-900 transition-colors">
          Home
        </Link>
        {typeLabel ? (
          <>
            <span aria-hidden="true" className="text-gray-400">
              /
            </span>
            <Link
              href={`/filters?listing_type=${encodeURIComponent(listingData.listing_type)}`}
              className="hover:text-gray-900 transition-colors"
            >
              {typeLabel}
            </Link>
          </>
        ) : (
          cityLabel && (
            <>
              <span aria-hidden="true" className="text-gray-400">
                /
              </span>
              <Link
                href={`/filters?city=${encodeURIComponent(cityLabel)}`}
                className="hover:text-gray-900 transition-colors capitalize"
              >
                {cityLabel}
              </Link>
            </>
          )
        )}
        {listingData?.title && (
          <>
            <span aria-hidden="true" className="text-gray-400">
              /
            </span>
            <span className="text-gray-800 truncate max-w-xs sm:max-w-md">
              {listingData.title}
            </span>
          </>
        )}
      </nav>

      {listingData ? (
        <>
          <Section1 data={listingData} />
          <Section2 data={listingData} />
        </>
      ) : (
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-72 bg-gray-200 rounded" />
          <div className="h-4 w-48 bg-gray-200 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 h-[280px] sm:h-[360px] md:h-[400px] lg:h-[460px]">
            <div className="md:col-span-2 md:row-span-2 bg-gray-200 rounded-2xl" />
            <div className="hidden md:block bg-gray-200 rounded-2xl" />
            <div className="hidden md:block md:row-span-2 bg-gray-200 rounded-2xl" />
            <div className="hidden md:block bg-gray-200 rounded-2xl" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
