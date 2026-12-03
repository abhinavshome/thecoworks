"use client";

import Image from "next/image";
import teamImg from "../../../public/team.jpg"; // replace with your image
import workspaceImg from "../../../public/space.jpg"; // replace with your image

const Section3: React.FC = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto px-6 md:px-12 space-y-20">
        
        {/* Who are we? */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left - Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who are we?</h2>
            <p className="text-gray-600 leading-relaxed">
              Launched in Delhi in 2017, The Coworks is one of the largest workspace
              providers in the country. We are the new age workspace experts.
              Our workspaces are curated after careful deliberation and an
              empathic understanding of user needs, backed by years of
              expertise in commercial real-estate. We are present across 10
              cities, enabling tens of thousands of people to make magic
              everyday. We are changing the way commercial real-estate works by
              providing everyone with the freedom and flexibility to work
              anywhere and any-way they like.
            </p>
          </div>
          {/* Right - Image */}
          <div className="flex justify-center">
            <Image
              src={teamImg}
              alt="Our Team"
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>

        {/* What do we stand for? */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left - Image */}
          <div className="flex justify-center order-1 md:order-none">
            <Image
              src={workspaceImg}
              alt="Workspace"
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
          {/* Right - Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What do we stand for?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At The Coworks, we stand for creating ecosystems that empower people to
              build, innovate, create, grow and explore progress to the best of
              their abilities. We invest everyday into bridging the gap between
              people and the magic they can make through our carefully curated
              ecosystems.
            </p>

            <h3 className="font-semibold text-gray-900 mb-2">Vision</h3>
            <p className="text-gray-600 mb-6">
              To enable mavericks, make magic by providing work-friendly
              corners at a stone’s throw anywhere across the world
            </p>

            <h3 className="font-semibold text-gray-900 mb-2">Mission</h3>
            <p className="text-gray-600">
              To empower the new age workforce with freedom and flexibility to
              work in any way that they want and from anywhere by providing
              technology driven innovative workspace solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section3;
