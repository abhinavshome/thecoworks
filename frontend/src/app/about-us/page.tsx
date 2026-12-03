import React from "react";
import Section1 from "@/components/AboutUs/Section1";
import Section2 from "@/components/AboutUs/Section2";
import Section5 from "@/components/AboutUs/Section5";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "TheCoworks | Premium Managed Office Space for Rent in Noida Expressway.",
  description:
    "TheCoworks is a curated workspace aggregator connecting startups, SMEs, MSMEs, freelancers, and corporates with the best coworking spaces, managed offices, and flexible workspaces across India.",
};
const page = () => {
  return (
    <div>
      <Section1 />
      <Section2 />
      <Section5 />
    </div>
  );
};

export default page;
