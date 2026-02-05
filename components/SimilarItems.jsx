"use client";

import React, { useRef, useState } from "react";
import Slider from "react-slick";
import love from "../public/Images/similarProducts/love.png"
import bag from "../public/Images/similarProducts/bag-add.png"
import star from "../public/Images/star.png";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
const products = [
  {
    id: 1,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product4.png",
    price: 900,
    oldPrice: 1300,
    discount: 25,
    rating: 4.5,
    reviews: 2910,
    colors: ["#000000", "#8B4513", "#C0C0C0"],
  },
  {
    id: 2,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product3.png",
    price: 850,
    oldPrice: 1100,
    discount: 20,
    rating: 4.3,
    reviews: 1800,
    colors: ["#111827", "#9CA3AF"],
  },
  {
    id: 3,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product2.png",
    price: 900,
    oldPrice: 1300,
    discount: 25,
    rating: 4.5,
    reviews: 2910,
    colors: ["#000000", "#8B4513", "#C0C0C0"],
  },
  {
    id: 4,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product1.png",
    price: 850,
    oldPrice: 1100,
    discount: 20,
    rating: 4.3,
    reviews: 1800,
    colors: ["#111827", "#9CA3AF"],
  },
  {
    id: 5,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product2.png",
    price: 900,
    oldPrice: 1300,
    discount: 25,
    rating: 4.5,
    reviews: 2910,
    colors: ["#000000", "#8B4513", "#C0C0C0"],
  },
  {
    id: 2,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product3.png",
    price: 850,
    oldPrice: 1100,
    discount: 20,
    rating: 4.3,
    reviews: 1800,
    colors: ["#111827", "#9CA3AF"],
  },
  {
    id: 7,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product4.png",
    price: 900,
    oldPrice: 1300,
    discount: 25,
    rating: 4.5,
    reviews: 2910,
    colors: ["#000000", "#8B4513", "#C0C0C0"],
  },
  {
    id: 8,
    title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
    image: "/Images/similarProducts/product4.png",
    price: 850,
    oldPrice: 1100,
    discount: 20,
    rating: 4.3,
    reviews: 1800,
    colors: ["#111827", "#9CA3AF"],
  },
];

const SimilarItems = () => {
   const sliderRef = useRef(null);
   const [active, setActive] = useState(0);
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
    ],
    beforeChange: (_, next) => setActive(next),
  };

  return (
    <div className="mt-16 mb-20">
      {/* Title */}
      <div className="mb-5">
        <h2 className="md:text-2xl text-base font-semibold">Similar Items</h2>
        <span className="block h-1 w-10 rounded-full bg-[#BE968E] mt-1"></span>
      </div>

      {/* Slider */}
      <div className="relative h-105">
        <Slider  ref={sliderRef} {...settings}>
        {products.map((product) => (
          <div key={product.id} className="md:px-2 px-0">
            <div className="bg-white  p-3 ">
              {/* Image */}
              <div className="relative rounded-xl h-62 border border-[#b58e84]/15">
                <span className={`${(product.id === 2 || product.id === 4) ? "absolute" : "hidden"} top-2 left-2 text-[10px] bg-transparent border border-[#b58e84]/15 text-[#b58e84] px-3 py-1 rounded-lg`}>
                  {product.discount}% OFF
                </span>

                <div className="absolute top-2 right-2 z-10 flex gap-2">
                  <button className="bg-white md:p-1.5 p-1 rounded-md border border-[#b58e84]/15">
                    <Image src={bag} alt="bag-icon" className="w-5 h-5"/>
                  </button>
                  <button className="bg-white md:p-1.5 p-1 rounded-md border border-[#b58e84]/15">
                    <Image src={love} alt="love-icon" className="w-5 h-5"/>
                  </button>
                </div>

                <div
                  className="relative h-42 top-13 w-full "
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain rounded-lg"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="mt-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">Dresses</p>
                  <div className="flex items-center gap-1 text-sm">
                    <Image src={star} alt="star-icon" className="w-4 h-4"/>
                     <span className="mt-1 font-medium">{product.rating}</span>
                    <span className="text-gray-400 mt-1 text-xs">
                      ({product.reviews})
                    </span>
                  </div>
                </div>
                <h3 className="text-sm text-[#020202] font-medium line-clamp-2">
                  {product.title}
                </h3>

                <div className="flex md:flex-row flex-col md:items-center items-start justify-between">
                  <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">
                    AED {product.price}
                  </span>
                  <span className="text-gray-400 text-xs line-through">
                    AED {product.oldPrice}
                  </span>
                </div>

                {/* Color dots */}
                <div className="flex gap-1 mt-1 items-center">
                  {product.colors.map((c, i) => (
                    <div key={i}>
                      <span
                      
                      className="w-4 h-4 block rounded-full"
                      style={{ backgroundColor: c }}
                    />
                    
                    </div>
                  ))}
                  <span className="text-[14px]">+2</span>
                </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
      </Slider>
      {/* Left Arrow */}
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="absolute right-1/2 -translate-x-2 md:bottom-0 -bottom-10 
          w-10 h-10 rounded-full bg-[#E8EDF2] cursor-pointer flex items-center justify-center"
        >
          <ChevronLeft className="text-black text-[20px]" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="absolute left-1/2 translate-x-2 md:bottom-0 -bottom-10 
          w-10 h-10 rounded-full bg-[#BE968E] cursor-pointer flex items-center justify-center"
        >
          <ChevronRight className="text-white text-[20px]" />
        </button>
      </div>
    </div>
  );
};

export default SimilarItems;
