"use client";

import { Briefcase, Users, Building2, MapPin, Lightbulb } from "lucide-react";
import React from "react";

const stats = [
  {
    icon: <Briefcase className="w-10 h-10 text-sky-400" />,
    title: "500+ Workspaces",
    description:
      "A curated network offering maximum flexibility and productivity across locations, price points, and workspace types.",
  },
  {
    icon: <Users className="w-10 h-10 text-sky-400" />,
    title: "1,000+ Members",
    description:
      "A thriving community of working professionals, entrepreneurs, and businesses who trust us to find their perfect space.",
  },
  {
    icon: <Building2 className="w-10 h-10 text-sky-400" />,
    title: "50+ Companies",
    description:
      "Startups, MSMEs, SMEs, and enterprises — all finding their home through TheCoworks.",
  },
  {
    icon: <MapPin className="w-10 h-10 text-sky-400" />,
    title: "3 Cities",
    description:
      "And growing. Because great work deserves great spaces, everywhere.",
  },
  {
    icon: <Lightbulb className="w-10 h-10 text-sky-400" />,
    title: "6 Solution Offerings",
    description:
      "From hot desks to private offices, virtual offices to full-floor leasing — adapted to suit every kind of team and budget.",
  },
];

const Section2: React.FC = () => {
  return (
    <section className="w-full bg-white py-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Footprint</h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          From one city to a growing national presence, TheCoworks has been
          quietly building something big.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {stats.map((item, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;
