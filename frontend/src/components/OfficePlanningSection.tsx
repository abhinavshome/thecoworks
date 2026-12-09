import Image from "next/image";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const LEFT_FEATURES = [
  "Customised Managed Offices",
  "Dedicated Desks & Private Cabins",
  "Hybrid Solutions",
];

const RIGHT_FEATURES = [
  "Ready-to-move-in Custom Offices",
  "Hub & Spoke Offices",
  "Virtual Office",
];

export default function OfficePlanningSection() {
  return (
    <section className="bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text Section */}
        <div className="order-2 md:order-1">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
            Planning your next office space?
          </h2>
          <div className="w-12 h-[3px] bg-[#3eb889] mt-3 mb-5" />

          <p className="text-gray-600 mb-8 text-base sm:text-lg leading-relaxed">
            Get in touch with our office space experts to secure premium offices
            designed as per your needs.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
            {[LEFT_FEATURES, RIGHT_FEATURES].map((group, groupIdx) => (
              <ul key={groupIdx} className="space-y-3">
                {group.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="text-[#3eb889] w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-800 text-sm sm:text-base font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#3eb889] hover:bg-[#34a077] text-white px-6 py-3 rounded-sm font-semibold text-sm sm:text-base transition-colors"
          >
            Explore Office Spaces
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[420px] rounded-md overflow-hidden shadow-md border border-gray-200 order-1 md:order-2">
          <Image
            src="/sliderImg/2.png"
            alt="Modern office building exterior"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          />
        </div>
      </div>
    </section>
  );
}
