import React from "react";
import Image from "next/image";

const Section2 = () => {
  return (
    <div className="bg-[#1C1C1C] text-white relative flex flex-col items-center gap-10 py-16 md:pb-28 px-4 md:px-20">
      {/* Top decorative image (desktop only) */}
      <Image
        alt="top-img"
        src="/Home/tr2.png"
        className="absolute right-0 top-0 max-md:hidden h-50 w-50"
        height={200}
        width={200}
      />

      {/* Bottom decorative image (desktop only) */}
      <Image
        alt="bottom-img"
        src="/Home/tr2.png"
        className="absolute left-0 bottom-0 rotate-180 max-md:hidden h-50 w-50"
        height={200}
        width={200}
      />

      {/* Section Heading */}
      <div>
        <p className="text-center md:text-4xl text-xl font-semibold">
          What You Get From Us
        </p>
      </div>

      {/* Card Container */}
      <div className="flex flex-wrap max-md:flex-col justify-center gap-4">
        {[
          { text: "Flexible private offices", img: "/Home/v5.png" },
          { text: "Verified Spaces and Trusted Partners", img: "/Home/v1.png" },
          {
            text: "Earn While You Rent - upto 2 Lacs",
            img: "/Home/v2.png",
            color: "#1756B2",
          },
          { text: "100% offline support", img: "/Home/v3.png" },

          // { text: "Exclusive Brand Coupon Codes", img: "/Home/v4.png" },
        ].map((item, i) => (
          <div
            key={i}
            className={`flex items-center justify-between px-6 py-8 w-[250px] ${
              item.color ? "" : "bg-[#344049]"
            }`}
            style={{ backgroundColor: item.color || "#344049" }}
          >
            <Image
              src={item.img}
              height={100}
              width={100}
              className="h-10 w-10 object-contain"
              alt={item.text}
            />
            <p className="font-semibold text-sm">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Section2;
