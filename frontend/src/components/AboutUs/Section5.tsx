"use client";

import React from "react";
import Image from "next/image";

const Section5: React.FC = () => {
  const differentiators = [
    {
      title: "Lowest Price — Guaranteed",
      desc: "We negotiate hard so you don't have to. Every space on our platform comes with the best available price — no markups, no hidden fees.",
    },
    {
      title: "Zero Lock-In Options",
      desc: "Business evolves. Your workspace commitment should too. We specialise in flexible, short-term, and zero lock-in workspace solutions.",
    },
    {
      title: "Zero Security Deposit Spaces",
      desc: "Free up your capital for what matters — your business. We partner with spaces that don't ask you to park your money before you even start.",
    },
    {
      title: "Flexible Contracts",
      desc: "Month-to-month or long-term — you choose. We build agreements that work for your business model, not against it.",
    },
    {
      title: "Earn While You Rent",
      desc: "Our members enjoy exclusive rewards and referral benefits simply for using and recommending TheCoworks. Good deals should be shared.",
    },
    {
      title: "Zero Brokerage",
      desc: "No broker commissions. No middleman charges. We work for you — transparently and completely free of cost for space seekers.",
    },
  ];

  const solutions = [
    "Coworking Spaces — Hot desks and dedicated desks in vibrant, community-driven environments.",
    "Private / Managed Offices — Fully furnished, plug-and-play private offices for teams of all sizes.",
    "Virtual Offices — A premium business address, GST registration, and mail handling — without a physical office.",
    "Enterprise & Full-Floor Leasing — Large-format office solutions for growing teams needing 5,000 to 35,000+ sq ft.",
    "Coworking Space Marketing — Helping coworking operators grow occupancy through digital campaigns, content, and broker networks.",
    "Leasing Support — End-to-end commercial real estate leasing assistance for building owners and developers.",
  ];

  const values = [
    {
      title: "Simplicity",
      desc: "We cut through the clutter. Finding your next office should take days, not months.",
    },
    {
      title: "Integrity",
      desc: "No hidden charges. No false promises. What we say is what you get — every single time.",
    },
    {
      title: "Progressive",
      desc: "We think ahead. The future of work is flexible, digital, and borderless — and we're already there.",
    },
    {
      title: "Innovative",
      desc: "We don't follow the old real estate playbook. We write a new one — one that puts people first.",
    },
    {
      title: "Collaborative",
      desc: "We believe the best outcomes happen when great people work together — clients, partners, and our team included.",
    },
    {
      title: "User Centric",
      desc: "We are always in your corner. From the first enquiry to the day you move in — and beyond.",
    },
  ];

  return (
    <section className="md:mx-16 mx-4 px-4 sm:px-6 md:px-12 lg:px-20 py-16">
      {/* What Makes Us Different */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">
          What Makes Us Different
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <div key={index} className="space-y-2">
              <h3 className="font-semibold text-lg text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Solutions */}
      <div className="mb-16 border-t border-gray-200 pt-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800">
          Our Solutions
        </h2>
        <ol className="space-y-3 list-decimal list-inside">
          {solutions.map((sol, index) => (
            <li
              key={index}
              className="text-gray-600 text-sm md:text-base leading-relaxed"
            >
              {sol}
            </li>
          ))}
        </ol>
      </div>

      {/* Our Values */}
      <div className="border-t border-gray-200 pt-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">
          Our Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, index) => (
            <div key={index} className="space-y-2">
              <h3 className="font-semibold text-lg md:text-xl text-gray-800">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Journey */}
      <div className="mt-16 border-t border-gray-200 pt-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            Our Journey
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-4">
            TheCoworks was founded in 2025 by Sumit Vats — a professional with
            10 years of IT and tech experience and 5 years of hands-on coworking
            space operations expertise. That unique combination — tech thinking
            meets real estate insight — is exactly what makes TheCoworks
            different.
          </p>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-4">
            We started with a simple frustration: finding a great office space
            in India was unnecessarily complicated, opaque, and expensive.
            Brokers were slow. Landlords were rigid. Options were overwhelming
            but not curated. So we built the solution we wished existed.
          </p>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Today, TheCoworks operates across 3 cities with 500+ curated
            workspace listings, serving startups, MSMEs, SMEs, and enterprises
            that deserve better than the old way of renting office space. We are
            on our way to becoming India&apos;s most trusted workspace
            aggregator — one great workspace experience at a time.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <Image
              src="/about.webp"
              alt="Our Journey"
              width={600}
              height={400}
              className="rounded-xl shadow-lg object-cover w-full h-48 sm:h-56 md:h-64 lg:h-72"
            />
          </div>
        </div>
      </div>

      {/* Our Promise */}
      <div className="mt-16 border-t border-gray-200 pt-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
          Our Promise To You
        </h2>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-3xl mb-2">
          Whether you are a startup looking for your first office, an MSME
          scaling to a new city, a coworking operator with vacant seats to fill,
          or a building owner looking for the right tenant — TheCoworks is built
          for you.
        </p>
        <p className="text-lg font-semibold text-gray-800 mt-4">
          Your workspace. Your terms. Zero compromise.
        </p>
      </div>
    </section>
  );
};

export default Section5;
