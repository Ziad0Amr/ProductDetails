"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slider from "react-slick";

const images = [
  "/Images/productImages/red.png",
  "/Images/productImages/man.png", 
  "/Images/productImages/white.png",
  "/Images/productImages/red.png",
];

const ProductImages = () => {
  const sliderRef = useRef(null);

  const [active, setActive] = useState(1);

  const settings = {
    dots: false,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    initialSlide: 1, 
    beforeChange: (_, next) => setActive(next),
  };

  return (
    <div className="lg:w-131 w-full">
      {/* Main Image */}
      <div className="relative rounded-2xl lg:mx-0 mx-auto bg-gray-100 max-w-131 max-h-121.25 overflow-hidden">
        {/* Shadow Overlay */}
        <div className="absolute top-0 left-0 w-full h-16 bg-linear-to-b from-black/30 to-transparent z-10 rounded-t-2xl"></div>
        {/* Top Bars */}
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 
            flex gap-2 z-20 shadow-2xl"
        >
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300
                ${active === i ? "bg-white w-30" : "bg-gray-300 w-30"}
              `}
            />
          ))}
        </div>

        <Slider ref={sliderRef} {...settings}>
          {images.map((src, i) => (
            <div key={i}>
              <div className="relative h-100 w-70 text-center mt-20 mx-auto">
                <Image src={src} alt="product" fill className="object-contain" />
              </div>
            </div>
          ))}
        </Slider>

        {/* Left Arrow */}
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="absolute left-4 top-1/2 -translate-y-1/2 
          w-10 h-10 rounded-full bg-[#C4C4C4] cursor-pointer flex items-center justify-center"
        >
          <ChevronLeft className="text-white text-[20px]" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="absolute right-4 top-1/2 -translate-y-1/2 
          w-10 h-10 rounded-full bg-[#BE968E] cursor-pointer flex items-center justify-center"
        >
          <ChevronRight className="text-white text-[20px]" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 mt-4">
        {images.slice(0, 3).map((src, i) => {
          const extraCount = images.length - 2;
          const isLast = i === 2 && images.length > 3;

          return (
            <button
              key={i}
              onClick={() => sliderRef.current.slickGoTo(isLast ? 2 : i)}
              className={`relative w-1/3 h-40 rounded-xl bg-gray-100 overflow-hidden border-2
                ${active === i ? "border-black" : "border-transparent"}
              `}
            >
              <Image
                src={src}
                alt=""
                fill
                className={`${isLast ? "brightness-75" : ""} object-contain`}
              />

              {/* bg Overlay */}
              {isLast && (
                <div className="absolute inset-0 bg-gray-900/70 flex items-center justify-center">
                  <span className="text-white font-semibold text-[32px]">
                    +{extraCount}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductImages;
