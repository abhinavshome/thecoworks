import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function TheCoworksProject() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
        {/* Left Content */}
        <div className="relative z-10 order-2 lg:order-1">
          <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-md ring-1 ring-gray-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold mb-8 text-gray-900">
              How The Coworks Project Works
            </h2>

            <ol className="space-y-4">
              {/* Step 1 */}
              <li className="flex items-start gap-5">
                <div className="flex-none w-8 h-8 rounded-full flex items-center justify-center font-semibold bg-gray-50 ring-1 ring-gray-300 text-gray-800">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900">
                    Choose Your Workspace
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">
                    Explore a range of flexible coworking options — from hot
                    desks to private offices — designed to fit every business
                    need.
                  </p>
                </div>
              </li>

              {/* Step 2 */}
              <li className="flex items-start gap-5">
                <div className="flex-none w-8 h-8 rounded-full flex items-center justify-center font-semibold bg-gray-50 ring-1 ring-gray-300 text-gray-800">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900">
                    Connect & Collaborate
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">
                    Join a thriving community of professionals and startups.
                    Network, collaborate, and grow with like-minded people.
                  </p>
                </div>
              </li>

              {/* Step 3 */}
              <li className="flex items-start gap-5">
                <div className="flex-none w-8 h-8 rounded-full flex items-center justify-center font-semibold bg-gray-50 ring-1 ring-gray-300 text-gray-800">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900">
                    Work Smarter, Grow Faster
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">
                    Enjoy world-class amenities, business support, and a vibrant
                    work environment designed to enhance productivity and
                    creativity.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-10">
              <Link
                href="/contact-us"
                className="inline-block w-full sm:w-auto rounded-md border border-gray-300 px-6 py-3 text-sm sm:text-base font-medium text-gray-800 hover:bg-gray-50 hover:shadow-sm transition-all duration-200"
              >
                Join The Coworks Community
              </Link>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative order-1 lg:order-2 w-full h-60 sm:h-72 md:h-96 lg:h-[420px] rounded-2xl overflow-hidden shadow-md">
          <Image
            src="/sliderImg/1.jpeg" // <-- replace with your coworking image in public folder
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
