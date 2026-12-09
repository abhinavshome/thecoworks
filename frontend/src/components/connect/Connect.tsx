import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "1",
    title: "Choose Your Workspace",
    description:
      "Explore a range of flexible coworking options — from hot desks to private offices — designed to fit every business need.",
  },
  {
    number: "2",
    title: "Connect & Collaborate",
    description:
      "Join a thriving community of professionals and startups. Network, collaborate, and grow with like-minded teams.",
  },
  {
    number: "3",
    title: "Work Smarter, Grow Faster",
    description:
      "Enjoy world-class amenities, business support, and a vibrant work environment designed to boost productivity.",
  },
];

export default function TheCoworksProject() {
  return (
    <section className="bg-white py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <div className="bg-white rounded-md p-6 sm:p-8 shadow-sm border border-gray-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              How The Coworks Project Works
            </h2>
            <div className="w-12 h-[3px] bg-[#3eb889] mt-2.5 mb-8" />

            <ol className="space-y-6">
              {STEPS.map((step) => (
                <li key={step.number} className="flex items-start gap-4">
                  <div className="flex-none w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-[#eef9f4] text-[#3eb889] border border-[#3eb889]/30">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-base sm:text-lg text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-sm bg-[#3eb889] hover:bg-[#34a077] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-colors"
              >
                Join The Coworks Community
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative order-1 lg:order-2 w-full h-64 sm:h-80 md:h-96 lg:h-[440px] rounded-md overflow-hidden shadow-md border border-gray-200">
          <Image
            src="/sliderImg/1.jpeg"
            alt="The Coworks Project Office"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
