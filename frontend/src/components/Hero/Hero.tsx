"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, Check, Globe, Building2, Users } from "lucide-react";

const SPACE_TYPES = [
  { label: "Coworking Space", listingType: "coworking" },
  { label: "Office Space", listingType: "office_space" },
] as const;

const HERO_STATS = [
  { icon: Globe, label: "10+ Cities in India" },
  { icon: Building2, label: "1,000+ Verified Spaces" },
  { icon: Users, label: "10,000+ Seats Delivered" },
];

export default function HeroSection() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    "coworking",
    "office_space",
  ]);
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  const toggleSpaceType = (listingType: string) => {
    setSelectedTypes((prev) =>
      prev.includes(listingType)
        ? prev.filter((item) => item !== listingType)
        : [...prev, listingType],
    );
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (selectedTypes.length === 1) {
      params.set("listing_type", selectedTypes[0]);
    }
    const trimmed = searchText.trim();
    if (trimmed) {
      params.set("search", trimmed);
    }

    const queryString = params.toString();
    router.push(queryString ? `/filters?${queryString}` : "/filters");
  };

  return (
    <section
      className="relative min-h-[520px] lg:min-h-[580px] bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('/sliderImg/slider5.jpeg')" }}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/60 via-black/45 to-black/30" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-[660px]">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white mb-6 drop-shadow-sm">
            Where would you like to{" "}
            <span className="text-[#42be8d]">work?</span>
          </h1>

          {/* White Search Card */}
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-sm shadow-xl p-6 sm:p-7 text-gray-800"
          >
            {/* 2 Space Type Checkboxes */}
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mb-5">
              {SPACE_TYPES.map((type) => {
                const isChecked = selectedTypes.includes(type.listingType);
                return (
                  <label
                    key={type.listingType}
                    className="inline-flex items-center gap-2.5 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSpaceType(type.listingType)}
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded-[2px] flex items-center justify-center border transition-colors ${
                        isChecked
                          ? "bg-[#3eb889] border-[#3eb889] text-white"
                          : "bg-white border-gray-300 text-transparent"
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      {type.label}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Search Input Box */}
            <div className="flex items-center border-[1.5px] border-[#3eb889] rounded-sm px-3.5 py-2.5 bg-white">
              <button
                type="submit"
                aria-label="Search workspaces"
                className="text-gray-400 hover:text-[#3eb889] mr-3 cursor-pointer shrink-0 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <input
                type="text"
                placeholder="Search by city, area, or workspace..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                aria-label="Search workspaces"
                className="w-full text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
              />
            </div>

            {/* Bottom Trust Stats */}
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs sm:text-sm text-gray-500">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </form>

          {/* Tagline */}
          <p className="mt-5 text-sm sm:text-base font-medium text-white drop-shadow-sm">
            India&apos;s Premier Coworking &amp; Office Space Marketplace | Search
            &amp; Get Quotes Today
          </p>
        </div>
      </div>
    </section>
  );
}
