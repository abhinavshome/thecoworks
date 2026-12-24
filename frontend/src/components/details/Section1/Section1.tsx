"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import "react-photo-view/dist/react-photo-view.css";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { Check, Layers, MapPin, Share2 } from "lucide-react";

const formatRent = (value?: string | number): string | null => {
  if (value === undefined || value === null) return null;
  const raw = String(value).trim();
  if (!raw) return null;
  const cleaned = raw.replace(/[₹,\s]/g, "");
  if (/^\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned).toLocaleString("en-IN");
  }
  return raw.replace(/^₹\s*/, "");
};

const Section1 = ({ data }: { data: any }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Flatten the nested images array safely and drop empty entries
  const images: string[] = Array.isArray(data?.images)
    ? data.images.flat().filter(Boolean)
    : [];

  const locationText = [data?.landmark, data?.city]
    .map((part) => (typeof part === "string" ? part.trim() : ""))
    .filter(Boolean)
    .join(", ");

  const mapQuery = data?.full_address || locationText;
  const formattedRent = formatRent(data?.rent);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: data?.title || "Workspace listing",
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleViewAll = () => {
    heroRef.current?.click();
  };

  const galleryLayoutClass =
    images.length >= 4
      ? "grid-cols-1 md:grid-cols-4 md:grid-rows-2"
      : images.length === 3
        ? "grid-cols-1 md:grid-cols-3 md:grid-rows-2"
        : images.length === 2
          ? "grid-cols-1 md:grid-cols-2 md:grid-rows-1"
          : "grid-cols-1";

  const heroSpanClass =
    images.length >= 3
      ? "md:col-span-2 md:row-span-2"
      : "md:col-span-1 md:row-span-1";

  return (
    <section>
      {/* Title, Location & Price Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6 mb-5">
        <div className="min-w-0">
          {data?.title && (
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight leading-tight">
              {data.title}
            </h1>
          )}
          {locationText && (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600">
              <span>{locationText}</span>
              {mapQuery && (
                <>
                  <span aria-hidden="true" className="text-gray-300">
                    |
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      mapQuery,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-700 hover:text-[#3eb889] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#3eb889]" />
                    View on Map
                  </a>
                </>
              )}
            </div>
          )}
        </div>

        {formattedRent && (
          <div className="shrink-0 sm:text-right">
            <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-tight">
              Starting
            </p>
            <p className="flex items-baseline sm:justify-end gap-1 mt-0.5">
              <span className="text-2xl sm:text-[28px] font-bold text-[#3eb889] leading-none">
                ₹{formattedRent}/
              </span>
              <span className="text-sm sm:text-base font-medium text-gray-800">
                month
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Photo Gallery */}
      {images.length > 0 && (
        <div className="relative">
          <PhotoProvider>
            <div
              className={`grid ${galleryLayoutClass} gap-3 h-[280px] sm:h-[360px] md:h-[400px] lg:h-[460px]`}
            >
              {/* Left Large Hero Image */}
              {images[0] && (
                <PhotoView src={images[0]}>
                  <div
                    ref={heroRef}
                    className={`${heroSpanClass} group relative overflow-hidden cursor-pointer rounded-2xl bg-gray-100`}
                  >
                    <Image
                      src={images[0]}
                      alt={data?.title || "Workspace photo"}
                      fill
                      priority
                      sizes={
                        images.length >= 3
                          ? "(max-width: 768px) 100vw, 50vw"
                          : images.length === 2
                            ? "(max-width: 768px) 100vw, 50vw"
                            : "100vw"
                      }
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </PhotoView>
              )}

              {/* Middle Top Image */}
              {images[1] && (
                <PhotoView src={images[1]}>
                  <div
                    className={`hidden md:block ${
                      images.length >= 3
                        ? "md:col-start-3 md:row-start-1"
                        : "md:col-start-2 md:row-start-1"
                    } group relative overflow-hidden cursor-pointer rounded-2xl bg-gray-100`}
                  >
                    <Image
                      src={images[1]}
                      alt={`${data?.title || "Workspace"} photo 2`}
                      fill
                      sizes={images.length >= 4 ? "25vw" : "33vw"}
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </PhotoView>
              )}

              {/* Middle Bottom Image */}
              {images[2] && (
                <PhotoView src={images[2]}>
                  <div className="hidden md:block md:col-start-3 md:row-start-2 group relative overflow-hidden cursor-pointer rounded-2xl bg-gray-100">
                    <Image
                      src={images[2]}
                      alt={`${data?.title || "Workspace"} photo 3`}
                      fill
                      sizes={images.length >= 4 ? "25vw" : "33vw"}
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </PhotoView>
              )}

              {/* Right Tall Image */}
              {images[3] && (
                <PhotoView src={images[3]}>
                  <div className="hidden md:block md:col-start-4 md:row-start-1 md:row-span-2 group relative overflow-hidden cursor-pointer rounded-2xl bg-gray-100">
                    <Image
                      src={images[3]}
                      alt={`${data?.title || "Workspace"} photo 4`}
                      fill
                      sizes="25vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </PhotoView>
              )}

              {/* Hidden additional images for PhotoView */}
              {images.slice(4).map((item, i) => (
                <PhotoView src={item} key={`${item}-${i}`}>
                  <div className="hidden" />
                </PhotoView>
              ))}
            </div>
          </PhotoProvider>

          {/* Share Button Overlay */}
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
            {copied && (
              <span className="px-2.5 py-1 rounded-md bg-gray-900/90 text-white text-xs font-medium shadow">
                Link copied
              </span>
            )}
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share this workspace"
              className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 text-gray-800 shadow-md flex items-center justify-center transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#3eb889]" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* View All Photos Button Overlay */}
          <button
            type="button"
            onClick={handleViewAll}
            className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-gray-900 text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            View All Photos
          </button>
        </div>
      )}
    </section>
  );
};

export default Section1;
