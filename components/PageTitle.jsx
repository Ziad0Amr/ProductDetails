import React from "react";
import backgroundTitle from "../public/Images/backgroundTitle.png";
import Image from "next/image";
const PageTitle = () => {
  return (
    <div className="relative sm:h-50 h-40">
      <Image
        src={backgroundTitle}
        alt="backgroundTitle"
        className="bg-cover w-full h-full absolute inset-0 z-10"
      />
      {/* title */}
      <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Mobile */}
        <h2 className="block md:hidden font-semibold text-[24px] text-[#020202] text-center">
          T-Shirt
        </h2>

        {/* Tablet & Desktop */}
        <h2 className="hidden md:block font-semibold text-[32px] text-[#020202] text-center">
          Product Details
        </h2>
      </div>
    </div>
  );
};

export default PageTitle;
