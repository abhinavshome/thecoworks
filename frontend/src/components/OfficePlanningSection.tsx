// app/components/OfficePlanningSection.tsx

import Image from "next/image";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function OfficePlanningSection() {
  const leftFeatures = [
    "Customised Managed Offices",
    "Dedicated Desks & Private Cabins",
    "Hybrid Solutions",
  ];

  const rightFeatures = [
    "Ready-to-move-in Custom Offices",
    "Hub & Spoke Offices",
    "Virtual Office",
  ];

  return (
    <section className="bg-gray-50 py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* ===== Text Section ===== */}
        <div className="order-2 md:order-1">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-3 leading-snug">
            Planning your next office space?
          </h2>

          <p className="text-gray-600 mb-8 text-base sm:text-lg">
            Get in touch with our office space experts to secure premium offices
            designed as per your needs.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <ul className="space-y-3">
              {leftFeatures.map((item) => (
                <li key={item} className="flex items-start space-x-2">
                  <CheckCircle className="text-blue-600 w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-800 text-sm sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="space-y-3">
              {rightFeatures.map((item) => (
                <li key={item} className="flex items-start space-x-2">
                  <CheckCircle className="text-blue-600 w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-800 text-sm sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Button */}
          <Link
            href="/contact-us"
            className="inline-block bg-blue-700 text-white px-6 py-3 rounded-md font-medium text-sm sm:text-base hover:bg-blue-800 transition-all duration-300"
          >
            Explore Office Spaces
          </Link>
        </div>

        {/* ===== Image Section ===== */}
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[420px] rounded-xl overflow-hidden shadow-lg order-1 md:order-2">
          <Image
            src="/sliderImg/2.png" // replace with your image path
            alt="Modern office building exterior"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw,
                   (max-width: 1200px) 50vw,
                   600px"
          />
        </div>
      </div>
    </section>
  );
}
