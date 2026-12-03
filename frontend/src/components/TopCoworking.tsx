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
    <section className="max-w-7xl mx-auto py-12">
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">
          <span className="relative">
            <span className="text-2xl md:text-3xl font-bold text-gray-800">
              Popular Cities In India
            </span>
          </span>
        </h2>
        <div className="w-16 h-[2px] bg-blue-500 mx-auto mt-3"></div>
      </div>

      {/* Horizontal scroll on mobile, grid on larger screens */}
      <div className="flex gap-4 overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 scrollbar-hide px-2">
        {coworkingCities.map((city, index) => (
          <div
            key={index}
            className="relative min-w-[250px] sm:min-w-0 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-transform duration-300 cursor-pointer hover:scale-[1.02]"
            onClick={() => handleCityClick(city.name)}
          >
            <Image
              src={city.image}
              alt={city.name}
              width={500}
              height={350}
              className="object-cover w-full h-40"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-lg font-semibold">{city.name}</h3>
              <p className="text-white text-sm">{city.tagline}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
