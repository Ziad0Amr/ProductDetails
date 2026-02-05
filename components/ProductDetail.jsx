"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import bag from "../public/Images/bag-add.png";
import love from "../public/Images/love.png";
import shopping from "../public/Images/shopping bag.png";
import AnimatedDropdown from "./AnimatedDropdown";

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("red");
  const [size, setSize] = useState("2XI");
  const [type, setType] = useState("Cotton");

  const colors = [
    { name: "Red", value: "red", hex: "#FF0000" },
    { name: "Blue", value: "blue", hex: "#CBD5E1" },
    { name: "Beige", value: "beige", hex: "#BFAF91" },
    { name: "Light Blue", value: "lightblue", hex: "#93C5FD" },
    { name: "Gray", value: "gray", hex: "#9CA3AF" },
  ];

  return (
    <div className="w-full mx-auto p-6 pt-0 bg-white">
      {/* Type Badge and icons */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold border border-[#BE968E] px-5 py-2 rounded-full text-[#BE968E]">
          T-Shirt
        </span>
        <div className="flex items-center gap-2">
          <div className="border border-[#be968e]/20 w-10 h-10  rounded-lg cursor-pointer">
            <Image src={bag} alt="bag-icon" className="w-7 h-7 mx-auto mt-1" />
          </div>
          <div className="border border-[#BE968E]/20 w-10 h-10  rounded-lg cursor-pointer">
            <Image
              src={love}
              alt="love-icon"
              className="w-7 h-7 mx-auto mt-1"
            />
          </div>
        </div>
      </div>

      {/* Product Title */}
      <h1 className="mt-5 md:text-2xl text-base font-semibold text-[#020202] w-[90%]">
        J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
      </h1>

      {/* Price */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-lg font-bold text-gray-900">$300.00</span>
        <span className="text-sm line-through text-gray-400">$360.00</span>
      </div>
      <p className="text-xs font-normal text-[#333333] mt-1">
        This price is exclusive of taxes.
      </p>

      {/* Description */}
      <p className="md:text-sm text-[12px] text-[#020202] mt-3 md:w-[78%] w-80">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
        nonummy. Lorem ipsum dolor sit amet, diam nonummy.
      </p>
      {/* herizonal line */}
      <hr className="my-5 text-[#E6E6E6]" />
      {/* Type and Size Dropdowns */}
      <div className="flex flex-col gap-4 max-w-xs">
        <AnimatedDropdown
          label="Type"
          options={["Cotton", "Silk", "Linen"]}
          value={type}
          onChange={setType}
        />

        <AnimatedDropdown
          label="Size"
          options={["2XI", "XL", "L", "M"]}
          value={size}
          onChange={setSize}
        />
      </div>

      {/* Colors */}
      <div className="mt-6">
        <p className="text-xl text-[#020202] font-medium mb-2">Colors</p>

        <div className="flex gap-4">
          {colors.map((color) => (
            <div key={color.value} className="flex flex-col items-center">
              <div
                onClick={() => setSelectedColor(color.value)}
                className={`w-12 h-12 rounded-full border flex items-center justify-center cursor-pointer bg-[#F4F7F9]
            ${selectedColor === color.value ? "border-black" : "border-transparent"}
          `}
              >
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: color.hex }}
                />
              </div>

              {/* Color name (only show for selected color) */}
              {selectedColor === color.value && (
                <span className="mt-1 text-sm text-[#545454]">
                  {color.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quantity and Add to Cart */}
      <p className="text-xl text-[#020202] mt-4">Quantity <span className="text-[#8A8A8A] text-base">($300.00 for Piece)</span></p>
      <div className="mt-4 flex md:flex-row flex-col md:items-center items-start justify-between gap-4">
        {/* Quantity and  Price*/}
        <div className=" flex items-center  gap-5">
            {/* Quantity */}
        <div className="flex items-center justify-between  bg-[#F5F5F5] p-2 w-38.5  rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-1.5 bg-white rounded-md"
          >
            <Minus className="w-4 h-4  text-black/20 font-medium cursor-pointer" />
          </button>
          <span className="px-4 text-lg font-medium">
            {quantity.toString().padStart(2, "0")}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="p-1.5 bg-white rounded-md"
          >
            <Plus className="w-4 h-4 text-black  font-medium cursor-pointer" />
          </button>
        </div>

        {/* Price */}
        <span className="text-2xl font-medium text-[#020202]">
          ${(300 * quantity).toFixed(2)}
        </span>
        </div>

        {/* Add to Cart */}
        <button className=" bg-[#BE968E] md:w-58.5 w-full flex items-center gap-1 justify-center cursor-pointer text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-[#a57c6e] transition">
          Add To Cart
          <Image src={shopping} alt="shopping-icon" className="w-5 h-5"/>
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
