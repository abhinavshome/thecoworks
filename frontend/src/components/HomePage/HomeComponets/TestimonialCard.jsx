import React from "react";
import Image from "next/image";
import { User, Quote } from "lucide-react";

const TestimonialCard = ({ data }) => {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6 p-6 border border-gray-200 rounded-md h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <Image
            src={data.mainImage}
            alt="Workspace partner logo"
            height={40}
            width={40}
            className="h-9 w-9 object-contain"
          />
          <Quote className="w-5 h-5 text-[#3eb889]/60" />
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">
          {data.testimonial}
        </p>
      </div>

      <div>
        <div className="h-px bg-gray-100 w-full mb-4" />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#eef9f4] text-[#3eb889] flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="font-semibold text-sm text-gray-900">
              {data.userName}
            </div>
            <div className="text-xs text-gray-500">{data.userAffiliation}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
