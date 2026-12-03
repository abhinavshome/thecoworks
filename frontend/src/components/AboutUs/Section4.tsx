"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react"; // for read more arrow

// Dummy logos (replace with actual paths from /public)
import investor1 from "../../../public/india.webp";
import investor2 from "../../../public/india.webp";
import investor3 from "../../../public/india.webp";
import investor4 from "../../../public/india.webp";
import investor5 from "../../../public/india.webp";

import press1 from "../../../public/toi.webp";
import press2 from "../../../public/toi.webp";
import press3 from "../../../public/toi.webp";
import press4 from "../../../public/toi.webp";

const investors = [
  { name: "India Quotient", logo: investor1 },
  { name: "RB Investments", logo: investor2 },
  { name: "LetsVenture", logo: investor3 },
  { name: "Gemba Capital", logo: investor4 },
  { name: "Anupam Mittal", logo: investor5 },
];

const pressCoverage = [
  {
    name: "The Times Of India",
    desc: "How work from home is moving to work near home",
    logo: press1,
    link: "#",
  },
  {
    name: "Hindustan Times",
    desc: "The new normal: Co-working spaces become popular.",
    logo: press2,
    link: "#",
  },
  {
    name: "NDTV Gadget 360",
    desc: "Forget Co-Working Offices - The Coworks Helps You Find Cafes and Bars to Work From",
    logo: press3,
    link: "#",
  },
  {
    name: "Inc42",
    desc: "India Quotient Leads $1.5 Mn Pre-Series A Funding For The Coworks",
    logo: press4,
    link: "#",
  },
];

const Section4: React.FC = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto px-6 md:px-12 space-y-20">
        {/* Investors */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2 ">
            Our Investors
          </h2>
          <p className="text-gray-600 mb-10">
            We are humbled to be backed by some of the leading venture funds and
            angel investors in the country.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {investors.map((inv, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center bg-white rounded-lg shadow-md p-6"
              >
                <Image
                  src={inv.logo}
                  alt={inv.name}
                  className="h-16 w-auto object-contain mb-3"
                />
                <p className="text-sm font-medium text-gray-800">{inv.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Press Coverage */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Press Coverage
          </h2>
          <p className="text-gray-600 mb-10">
            As we spearhead a revolution to make productive ecosystems
            accessible for everyone, we are grateful for those who covered and
            featured the magic we are creating everyday.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {pressCoverage.map((press, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col"
              >
                <Image
                  src={press.logo}
                  alt={press.name}
                  className="h-16 w-auto object-contain mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {press.name}
                </h3>
                <p className="text-sm text-gray-600 flex-grow">{press.desc}</p>
                <a
                  href={press.link}
                  className="text-blue-600 font-medium mt-4 flex items-center hover:underline"
                >
                  Read More <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4;
