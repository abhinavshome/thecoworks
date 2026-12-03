import React from "react";
import Image from "next/image";
import { FaUserAlt } from "react-icons/fa";

const TestimonialCard = ({ data }) => {
  return (
    <div className="shadow-sm flex flex-col gap-7 p-5 border-[1px] border-[#BAB7B7] rounded-xl">
      
      {/* Main Image */}
      <div>
        <Image
          src={data.mainImage}
          alt="testimonial image"
          height={100}
          width={100}
          className="h-10 w-10"
        />
      </div>

      {/* Testimonial Text */}
      <div className="font-semibold text-sm text-gray-800">
        {data.testimonial}
      </div>

      <div className="h-[1px] bg-[#BAB7B7] w-full"></div>

      {/* User Section */}
      <div className="flex gap-4 text-gray-800">
        <div>
          <FaUserAlt size={40} />

        </div>

        <div className="flex flex-col gap-2">
          <div className="font-bold text-sm text-gray-800">{data.userName}</div>
          <div className="font-thin text-sm text-gray-800">
            {data.userAffiliation}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
