"use client";

import Image from "next/image";
import aboutImg from "../../../public/sliderImg/slider7.jpeg";

const Section1: React.FC = () => {
  return (
    <section className="w-full bg-gray-100 py-8 md:py-16">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Text */}
        <div>
          <h3 className="text-green-600 font-semibold uppercase tracking-wide mb-2">
            About TheCoworks
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            We Believe…
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-4">
            Work is not just about a desk and a chair. It&apos;s about energy,
            community, and the freedom to build something extraordinary. We
            believe that when people work in the right environment — one that
            inspires, connects, and empowers — they don&apos;t just do their
            jobs. They make magic.
          </p>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            At TheCoworks, our mission is simple: make finding and accessing the
            perfect workspace as easy, transparent, and rewarding as possible.
            Whether you&apos;re a solo founder, a growing startup, an MSME
            scaling fast, or an enterprise team looking for a flexible footprint
            — we find the right space, at the right price, on your terms. We are
            not just a marketplace. We are your workspace partner.
          </p>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center md:justify-end">
          <Image
            src={aboutImg}
            alt="Team working together"
            width={500}
            height={350}
            className="rounded-lg shadow-lg object-cover w-full max-w-md md:max-w-lg"
            priority
          />
        </div>
      </div>

      {/* What We Do */}
      <div className="container mx-auto px-6 md:px-12 mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          What We Do
        </h2>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-4xl mb-3">
          TheCoworks is a curated workspace aggregator connecting space seekers
          — startups, SMEs, MSMEs, freelancers, and corporates — with the best
          coworking spaces, managed offices, and flexible workspaces across
          India.
        </p>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-4xl">
          On the other side, we help coworking operators and building owners
          fill their vacant seats and unutilised floors through our broker
          network, digital marketing, and leasing services — turning empty
          spaces into thriving communities. We sit right at the intersection of
          demand and supply — and we make both sides win.
        </p>
      </div>
    </section>
  );
};

export default Section1;
