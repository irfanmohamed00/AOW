
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    title: "Skill",
    highlight: "Assessment",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driving licence skill assessment",
    position: "left",
  },
  {
    title: "Quiz",
    highlight: "Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Quiz excellence",
    position: "left",
  },
  {
    title: "Learning",
    highlight: "Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Learning journey",
    position: "left",
  },
  {
    title: "Hiring",
    highlight: "Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Hiring simplified",
    position: "center",
  },
];

export default function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? banners.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % banners.length);
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const activeBanner = banners[activeIndex];

  return (
    <section
     className="relative w-full h-[85vh] min-h-[550px] max-h-[850px] bg-white overflow-hidden mb-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Banner Image - starts below navbar */}
      <div className="absolute inset-0">
        <Image
          key={activeBanner.image}
          src={activeBanner.image}
          alt={activeBanner.alt}
          fill
          priority={activeIndex === 0}
          sizes="100vw"
          className="object-contain md:object-cover animate-banner-zoom"
        />
      </div>

      {/* Banner Heading */}
      <div
        key={activeIndex}
        className={`absolute top-[120px] md:top-[125px] z-20 w-full px-6 md:px-14 animate-banner-text ${
          activeBanner.position === "center"
            ? "text-center"
            : "text-left"
        }`}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold leading-tight">
          <span className="text-[#35618d]">
            {activeBanner.title}
          </span>{" "}
          <span className="text-[#e0ae27]">
            {activeBanner.highlight}
          </span>
        </h1>
      </div>

      {/* Previous Button */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous banner"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg text-[#35618d] hover:bg-white transition-all hover:scale-110"
      >
        <ChevronLeft size={26} />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next banner"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg text-[#35618d] hover:bg-white transition-all hover:scale-110"
      >
        <ChevronRight size={26} />
      </button>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {banners.map((banner, index) => (
          <button
            key={banner.highlight}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`h-3 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-9 bg-[#f04465]"
                : "w-3 bg-gray-400 hover:bg-gray-600"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
