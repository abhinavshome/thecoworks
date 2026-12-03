"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import Link from "next/link";
const url = process.env.NEXT_PUBLIC_BASE_URL;

interface OfficeOption {
  _id: string;
  title: string;
  slug: string;
  city: string;
  landmark: string;
  rent: string;
  listing_type: string;
  images: string[][];
}

export default function OfficeOptions() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [officeOptions, setOfficeOptions] = useState<OfficeOption[]>([]);

  // Fetch API data
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await axios.get(
          `${url}/filter-listings/filter?city=&tag_name=Featured&landmark=`,
        );
        if (response.data.success) {
          setOfficeOptions(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching office listings:", error);
      }
    };

    fetchListings();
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

  return (
    <section className="w-full px-4 py-12 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Featured Properties
        </h2>
        <p className="text-gray-500 text-sm md:text-base mt-2 max-w-2xl mx-auto">
          Browse our featured properties offering flexible coworking spaces,
          private offices, meeting rooms, and managed office solutions tailored
          to your business needs.
        </p>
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
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-black shadow-md p-2 rounded-full z-10 hidden md:block"
        >
          <FaChevronRight />
        </button>

        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide scroll-smooth"
        >
          <div className="flex gap-4 w-max px-1 md:px-4">
            {officeOptions.length > 0 ? (
              officeOptions.map((option) => (
                <div
                  key={option._id}
                  className="min-w-[280px] sm:min-w-[300px] md:min-w-[320px] lg:min-w-[340px] max-w-[340px] bg-white rounded-lg shadow-md overflow-hidden flex-shrink-0"
                >
                  <div className="h-48 w-full relative">
                    <Link
                      href={`/${option?.city?.toLowerCase().replace(/\s+/g, "-")}/${option?.slug}`}
                    >
                      <Image
                        src={
                          option.images?.[0]?.[0] || "/sliderImg/slider1.png" // fallback image
                        }
                        alt={option.title}
                        layout="fill"
                        objectFit="cover"
                      />
                    </Link>
                  </div>
                  <div className="p-4 text-left">
                    <h3 className="font-semibold text-md text-gray-800">
                      {option.title}
                    </h3>

                    {/* <p className="text-sm text-gray-700 font-medium mb-1">
                      {option.listing_type}
                    </p> */}

                    <p className="text-sm text-gray-700">
                      <span className="font-semibold"></span> {option.landmark},{" "}
                      {option.city}
                    </p>

                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Price:</span> ₹
                      {option.rent}/month
                    </p>

                    <a
                      href={`/${option?.city?.toLowerCase().replace(/\s+/g, "-")}/${option.slug}`}
                      className="text-sm text-gray-800 font-semibold hover:underline"
                    >
                      Explore {option.listing_type} →
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 p-4">No listings found.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
