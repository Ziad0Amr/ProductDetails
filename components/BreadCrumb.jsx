import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const BreadCrumb = () => {
  return (
    <div className="w-full bg-[#ECECEC66] rounded-2xl py-3 px-5 mt-2 flex items-center gap-1">
      <span className="font-medium text-base text-[#020202]">Home</span>
      <IoIosArrowForward className="text-base" />
      <span className="font-medium text-base text-[#020202]">Our Category</span>
      <IoIosArrowForward className="text-base" />
      {/* Mobile text */}
      <span className="font-medium text-base text-[#8A8A8A] block sm:hidden">
        T-Shirt
      </span>

      {/* Desktop text */}
      <span className="font-medium text-base text-[#8A8A8A] hidden sm:block">
        Product Details
      </span>
    </div>
  );
};

export default BreadCrumb;
