"use client";

import Marquee from "react-fast-marquee";
import Link from "next/link";
import { Calculator, Building2, FileSpreadsheet, ArrowRight } from "lucide-react";

const PLANNING_TOOLS = [
  {
    name: "Stamp Duty Calculator",
    subtitle: "Estimate lease registration & stamp costs",
    href: "/stamp-duty-cal",
    icon: FileSpreadsheet,
  },
  {
    name: "Coworking Space Calculator",
    subtitle: "Plan seat density & monthly workspace budgets",
    href: "/stamp-duty-cal",
    icon: Calculator,
  },
  {
    name: "Office Space Calculator",
    subtitle: "Estimate area requirements for your team",
    href: "/stamp-duty-cal",
    icon: Building2,
  },
];

export default function BrandsScroll() {
  const repeatedTools = [...PLANNING_TOOLS, ...PLANNING_TOOLS];

  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          The Coworks Planning Tools
        </h2>
        <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-3" />
        <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-xl mx-auto">
          Quick calculators to plan workspace costs, space sizing, and lease
          compliance.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <Marquee speed={55} gradient={false} pauseOnHover={true} direction="left">
          {repeatedTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link
                key={`${tool.name}-${index}`}
                href={tool.href}
                className="mx-3 inline-flex items-center gap-4 w-[300px] bg-[#f8fafb] border border-gray-200 hover:border-[#3eb889] hover:bg-white rounded-md p-4 shadow-sm transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-md bg-[#eef9f4] text-[#3eb889] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-[#3eb889] transition-colors truncate">
                    {tool.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">
                    {tool.subtitle}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#3eb889] shrink-0 transition-colors" />
              </Link>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
