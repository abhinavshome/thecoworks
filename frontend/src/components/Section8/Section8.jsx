"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import TestimonialCard from "../HomePage/HomeComponets/TestimonialCard";
import { testimonials } from "../HomePage/HomeComponets/dummyData";
import "swiper/css";
import "./section8.css";

const Section8 = () => {
  return (
    <section className="bg-[#f8fafb] border-t border-gray-200 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            What Our Members Say
          </h2>
          <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-3" />
          <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Hear from founders and teams who found their ideal office through
            The Coworks.
          </p>
        </div>

        <Swiper
          spaceBetween={24}
          slidesPerView={3}
          pagination={{ clickable: true }}
          modules={[Pagination, Navigation]}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
        >
          {testimonials.map((data) => (
            <SwiperSlide key={data.id} className="h-auto">
              <TestimonialCard data={data} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Section8;
