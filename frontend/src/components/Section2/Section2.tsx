import React from "react";
import Image from "next/image";

const VALUE_PROPS = [
  {
    text: "Flexible Private Offices",
    subtext: "Move-in ready workspaces sized for solo founders to large teams.",
    img: "/Home/v5.png",
  },
  {
    text: "Verified Spaces & Trusted Partners",
    subtext: "Curated workspaces inspected for quality, amenities, and compliance.",
    img: "/Home/v1.png",
  },
  {
    text: "Earn While You Rent — Up to ₹2 Lacs",
    subtext: "Unlock partner incentives and zero-brokerage commercial deals.",
    img: "/Home/v2.png",
  },
  {
    text: "100% Offline Dedicated Support",
    subtext: "End-to-end guided site tours, negotiation, and onboarding help.",
    img: "/Home/v3.png",
  },
];

const Section2 = () => {
  return (
    <section className="bg-[#3d8b72] text-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What You Get From Us
          </h2>
          <p className="text-white/85 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Transparent workspace discovery with verified partners and dedicated
            advisory across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUE_PROPS.map((item) => (
            <div
              key={item.text}
              className="bg-white text-gray-800 rounded-md p-6 shadow-md flex flex-col gap-4 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="w-12 h-12 rounded-md bg-[#eef9f4] flex items-center justify-center shrink-0">
                <Image
                  src={item.img}
                  height={32}
                  width={32}
                  className="h-7 w-7 object-contain brightness-0 opacity-80"
                  alt={item.text}
                />
              </div>
              <div>
                <h3 className="font-semibold text-base text-gray-900">
                  {item.text}
                </h3>
                <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                  {item.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;
