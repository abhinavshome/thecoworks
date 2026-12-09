"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const coworkingCities = [
  { name: "Gurugram", tagline: "Millennium City", image: "/images/gur.webp" },
  { name: "Hyderabad", tagline: "A City of Pearls", image: "/images/hydra.webp" },
  { name: "Bangalore", tagline: "India's Silicon Valley", image: "/images/bang.webp" },
  { name: "Mumbai", tagline: "A City of Dreams", image: "/images/mum.webp" },
  { name: "Pune", tagline: "Queen of the Deccan", image: "/images/pune.webp" },
  { name: "Delhi", tagline: "The Nation Capital", image: "/images/del.webp" },
  { name: "Noida", tagline: "The Hitech City", image: "/images/noida.webp" },
  { name: "Lucknow", tagline: "The City of Nawabs", image: "/images/lucknow.webp" },
];

export default function TopCoworking() {
  const router = useRouter();

  const handleCityClick = (cityName: string) => {
    router.push(`/filters?city=${encodeURIComponent(cityName)}`);
  };

  return (
    <section className="bg-[#f8fafb] border-y border-gray-200 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Popular Cities In India
          </h2>
          <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-3" />
          <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Discover top coworking hubs and managed offices across India&apos;s
            leading business districts.
          </p>
        </div>

        {/* Horizontal scroll on mobile, grid on larger screens */}
        <div className="flex gap-4 overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 scrollbar-hide pb-2">
          {coworkingCities.map((city) => (
            <button
              type="button"
              key={city.name}
              onClick={() => handleCityClick(city.name)}
              className="group relative min-w-[240px] sm:min-w-0 rounded-md overflow-hidden shadow-sm hover:shadow-md border border-gray-200 transition-all duration-300 cursor-pointer text-left"
            >
              <Image
                src={city.image}
                alt={city.name}
                width={500}
                height={350}
                className="object-cover w-full h-44 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-lg font-semibold group-hover:text-[#42be8d] transition-colors">
                  {city.name}
                </h3>
                <p className="text-white/85 text-xs sm:text-sm">{city.tagline}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
