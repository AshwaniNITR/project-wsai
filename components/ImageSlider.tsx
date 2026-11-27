"use client";

import React, { useEffect } from "react";

interface ImageSliderProps {
  images: string[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
  const triplicatedImages = [...images, ...images, ...images];

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
  @keyframes infiniteScroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-33.333%); }
  }

  .slider-track-desktop {
    animation: infiniteScroll 42s linear infinite;
    animation-play-state: running !important;
  }

  .slider-track-tablet {
    animation: infiniteScroll 35s linear infinite;
    animation-play-state: running !important;
  }

  .slider-track-mobile {
    animation: infiniteScroll 28s linear infinite;
    animation-play-state: running !important;
  }
`;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="w-full overflow-hidden py-4">
      <div className="hidden xl:block">
        <div className="slider-track-desktop flex gap-6 w-max">
          {triplicatedImages.map((src, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-80 h-52 rounded-2xl overflow-hidden border-2 border-orange-200/80 bg-[#FFFDF9]/80 shadow-lg hover:shadow-orange-500/20 transition-all duration-300"
            >
              <img
                src={src}
                alt={`ECE RF & Quantum Seminar Lab ${(index % images.length) + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/photo1NIT.jpeg";
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:block xl:hidden">
        <div className="slider-track-tablet flex gap-5 w-max">
          {triplicatedImages.map((src, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-72 h-48 rounded-2xl overflow-hidden border-2 border-orange-200/80 bg-[#FFFDF9]/80 shadow-lg transition-all duration-300"
            >
              <img
                src={src}
                alt={`ECE RF & Quantum Seminar Lab ${(index % images.length) + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/photo1NIT.jpeg";
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <div className="slider-track-mobile flex gap-4 w-max">
          {triplicatedImages.map((src, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 h-40 rounded-2xl overflow-hidden border-2 border-orange-200/80 bg-[#FFFDF9]/80 shadow-lg transition-all duration-300"
            >
              <img
                src={src}
                alt={`ECE RF & Quantum Seminar Lab ${(index % images.length) + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/photo1NIT.jpeg";
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
