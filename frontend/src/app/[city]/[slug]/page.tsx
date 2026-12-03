"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MdChevronRight } from "react-icons/md";
import Section1 from "../../../components/details/Section1/Section1";
import Section2 from "@/components/details/Section2/Section2";
import { addRecentlyViewed } from "@/utils/recentlyViewed";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const listingTypeLabel: Record<string, string> = {
  coworking: "Coworking",
  managed_office: "Managed Office",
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

  const typeLabel = listingData?.listing_type
    ? (listingTypeLabel[listingData.listing_type] ?? listingData.listing_type)
    : null;

  const cityLabel = listingData?.city ?? city;

  return (
    <div className="mt-3 md:mx-10 mx-2">
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap gap-1 text-sm text-gray-500 mb-3 px-1">
        <Link href="/" className="hover:text-gray-800 transition-colors">
          Home
        </Link>
        {/* <MdChevronRight className="text-gray-400" /> */}
        {/* <Link
          href="/listing-dashboard"
          className="hover:text-gray-800 transition-colors"
        >
          Listings
        </Link> */}
        {/* {typeLabel && (
          <>
            <MdChevronRight className="text-gray-400" />
            <span className="text-gray-500">{typeLabel}</span>
          </>
        )} */}
        {cityLabel && (
          <>
            <MdChevronRight className="text-gray-400" />
            <span className="text-gray-500">{cityLabel}</span>
          </>
        )}
        {listingData?.title && (
          <>
            <MdChevronRight className="text-gray-400" />
            <span className="text-gray-800 font-medium truncate max-w-xs">
              {listingData.title}
            </span>
          </>
        )}
      </nav>

      {listingData ? <Section1 data={listingData} /> : <p>Loading...</p>}
      {listingData ? <Section2 data={listingData} /> : <p>Loading...</p>}
    </div>
  );
};

export default Page;
