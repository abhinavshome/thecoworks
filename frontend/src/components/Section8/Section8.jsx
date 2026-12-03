"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import TestimonialCard from "../HomePage/HomeComponets/TestimonialCard"
import { testimonials } from "../HomePage/HomeComponets/dummyData"
import 'swiper/css';
import "./section8.css"

const Section8 = () => {
    return (
        <div className='md:px-20 lg:px28  p-4 py-2'>
            <div className='w-full flex flex-col py-10 '>
                <p className='text-center text-3xl font-bold text-black'>What Our Members Say</p>
            </div>

            <Swiper
                spaceBetween={50}
                slidesPerView={3}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                pagination={{ clickable: true }}

                modules={[Pagination, Navigation]}

                breakpoints={{
                    // when window width is >= 320px
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    // when window width is >= 640px
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    // when window width is >= 1024px
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                }}
            >
                {
                    testimonials.map((data) => (
                        <SwiperSlide key={data.id}>

                            <TestimonialCard data={data} />
                        </SwiperSlide>

                    ))
                }


            </Swiper>

        </div>
    )
}

export default Section8