"use client";
import React from "react";
import Image from "next/image";
import "react-photo-view/dist/react-photo-view.css";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { Poppins } from "next/font/google";
import { Image as ImgIcon } from "lucide-react";

const poppins = Poppins({
  weight: ["400", "500", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const Section1 = ({ data }: { data: any }) => {
  // flatten the nested array safely
  const images: string[] = data?.images?.flat?.() || [];

  return (
    <div>
      <PhotoProvider>
        <div className="relative grid grid-cols-2 grid-rows-2 sm:grid-cols-4 sm:grid-rows-2 gap-1.5 sm:gap-2.5 h-[50vh] sm:h-[55vh] md:h-[55vh] lg:h-[70vh]">
          {/* Large Hero Image */}
          {images[0] && (
            <PhotoView src={images[0]}>
              <div className="col-span-2 row-span-2 sm:col-span-2 sm:row-span-2 group relative overflow-hidden cursor-pointer rounded-md lg:rounded-2xl">
                <Image
                  src={images[0]}
                  alt="property image"
                  fill
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-2xl"
                />
              </div>
            </PhotoView>
          )}

          {/* Top Right */}
          {images[1] && (
            <PhotoView src={images[1]}>
              <div className="hidden sm:block sm:col-start-3 sm:row-start-1 group relative overflow-hidden cursor-pointer rounded-md lg:rounded-2xl">
                <Image
                  src={images[1]}
                  alt="property image"
                  fill
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-2xl"
                />
              </div>
            </PhotoView>
          )}

          {/* Bottom Middle */}
          {images[2] && (
            <PhotoView src={images[2]}>
              <div className="hidden sm:block sm:col-start-3 sm:row-start-2 group relative overflow-hidden cursor-pointer rounded-md lg:rounded-2xl">
                <Image
                  src={images[2]}
                  alt="property image"
                  fill
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-2xl"
                />
              </div>
            </PhotoView>
          )}

          {/* Bottom Right Large with View All */}
          {images[3] && (
            <PhotoView src={images[3]}>
              <div className="hidden sm:block sm:col-start-4 sm:row-start-1 sm:row-span-2 group relative overflow-hidden cursor-pointer rounded-md lg:rounded-2xl">
                <Image
                  src={images[3]}
                  alt="property image"
                  fill
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-2xl"
                />
                <button
                  className={`${poppins.className} absolute bottom-2 right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/90 text-black text-xs sm:text-sm font-medium tracking-wide shadow hover:bg-white`}
                >
                  <ImgIcon className="w-4 h-4" />
                  View all photos
                </button>
              </div>
            </PhotoView>
          )}

          {/* Hidden additional images for PhotoView */}
          {images.slice(4).map((item, i) => (
            <PhotoView src={item} key={i}>
              <div className="hidden" />
            </PhotoView>
          ))}
        </div>
      </PhotoProvider>
    </div>
  );
};

export default Section1;
