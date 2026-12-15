import React from "react";

import Hero from "@/components/Hero/Hero";
import OfficeOptions from "@/components/Section1/OfficeOptions";
import Section2 from "@/components/Section2/Section2";
import FeaturedOffice from "@/components/Section3/OfficeOptions";
import RecentlyViewd from "@/components/Section9/OfficeOptions";
import CoworkingStats from "@/components/Section4/CoworkingStats";
import Section8 from "@/components/Section8/Section8";
import Section10 from "@/components/Section10/BrandsSection";
import TopCoworking from "@/components/TopCoworking";
import FAQSection from "@/components/FAQSection/FAQSection";
import Connect from "@/components/connect/Connect";
import OfficePlanningSection from "@/components/OfficePlanningSection";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "TheCoworks | Premium Managed Office Space for Rent in Noida Expressway.",
  description:
    "Looking for a fully managed coworking office space in Noida, Delhi, Gurgaon and Pune ? TheCoworks offers flexible workstations, private cabins & conference rooms starting at ₹4,999/seat/month. Zero brokerage. Immediate start. Book your office today!",
  alternates: {
    canonical: "/",
  },
};
const page = () => {
  return (
    <div>
      <Hero />
      <OfficeOptions />
      <Section2 />
      <FeaturedOffice />
      <CoworkingStats />
      <Connect />
      <TopCoworking />
      <OfficePlanningSection />
      <Section8 />
      <RecentlyViewd />
      <Section10 />
      <FAQSection />
    </div>
  );
};

export default page;
