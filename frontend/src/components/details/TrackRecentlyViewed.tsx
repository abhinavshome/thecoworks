"use client";

import { useEffect } from "react";
import { addRecentlyViewed } from "@/utils/recentlyViewed";

interface TrackRecentlyViewedProps {
  listing: {
    _id: string;
    title: string;
    slug: string;
    city: string;
    landmark: string;
    image: string;
    rent?: string | number;
  };
}

/** Client-only tracker to record viewed listings in localStorage without forcing SSR off. */
export default function TrackRecentlyViewed({
  listing,
}: TrackRecentlyViewedProps) {
  useEffect(() => {
    if (!listing._id || !listing.slug) return;
    addRecentlyViewed({
      ...listing,
      rent: listing.rent ?? "",
    });
  }, [listing]);

  return null;
}
