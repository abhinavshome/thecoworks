"use client";

import { useEffect, useState } from "react";
import ListingCarousel from "@/components/common/ListingCarousel";
import {
  getRecentlyViewed,
  type RecentlyViewedProperty,
} from "@/utils/recentlyViewed";

export default function RecentlyViewedSection() {
  const [recentlyViewed, setRecentlyViewed] = useState<
    RecentlyViewedProperty[]
  >([]);

  useEffect(() => {
    setRecentlyViewed(getRecentlyViewed());
  }, []);

  if (recentlyViewed.length === 0) return null;

  return (
    <ListingCarousel
      title="Recently Viewed Properties"
      items={recentlyViewed}
      backgroundClass="bg-[#f8fafb] border-t border-gray-200"
    />
  );
}
