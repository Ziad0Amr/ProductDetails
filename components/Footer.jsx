import React from "react";
import Image from "next/image";

import footerbg from "../public/Images/footerbg.png";
import footermobile from "../public/Images/footermobile.png";
import footerIcon from "../public/Images/footerIcon.png";
import facebook from "../public/Images/facebook.png";
import telegram from "../public/Images/telegram.png";
import twitter from "../public/Images/twitter.png";
import instagram from "../public/Images/instagram.png";
import linkedin from "../public/Images/linkedin.png";
import gridicons_location from "../public/Images/gridicons_location.png";
import mdi_gmail from "../public/Images/mdi_gmail.png";
import phone from "../public/Images/ic_round-phone.png";
const Footer = () => {
  return (
    <footer className="relative w-full h-100%">
      {/* Background Image */}
      <Image
        src={footerbg}
        alt="Footer background"
        fill
        className="bg-cover md:opacity-100 opacity-0"
      />
      <Image
        src={footermobile}
        alt="Footer background"
        fill
        className="bg-cover md:opacity-0 opacity-100"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="max-w-7xl mx-auto w-[95%] md:w-[90%] relative z-30 lg:w-[80%] text-white pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 md:gap-20">
          {/* Left Section */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Image src={footerIcon} alt="Footer Icon" className="mb-5" />

            <p className="text-sm leading-6 text-gray-200">
              Ipsam in eos qui consequatur ab cum maxime. Soluta dolor quae
              ipsum in eos qui consequatur ab. Soluta dolor quae ipsum in eos
              consequatur ab cum maxime. Soluta dolor quae.
            </p>
          </div>

          {/* Middle Section */}
          <div className="col-span-1 md:col-span-2 flex items-start justify-between">
            {/* Contact Us */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Let Us Help</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-1">
                  <Image src={phone} alt="phone" className=""/>
                  <a href="#" className="hover:text-white">
                    +87 01928491
                  </a>
                </li>
                <li className="flex items-center gap-1">
                  <Image src={mdi_gmail} alt="mdi_gmail" className=""/>
                  <a href="#" className="hover:text-white">
                    Named@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-1">
                  <Image src={gridicons_location} alt="gridicons_location" className=""/>
                  <a href="#" className="hover:text-white">
                    381, cairo, egypt 
                  </a>
                </li>
              </ul>
            </div>
            {/* Let Us Help */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Let Us Help</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    My Account
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    All Products
                  </a>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div className="sm:static hidden">
              <h3 className="text-lg font-semibold mb-4">Policies</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Cancellation Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Send Email</h3>

            {/* Email Input */}
            <div className="flex bg-white rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-3 text-black outline-none"
              />
              <button className="px-6 bg-[#C19A91] text-white font-medium">
                Send
              </button>
            </div>

            {/* Social Icons */}
            <p className="text-base mt-6 mb-3 font-semibold">Follow Us</p>

            <div className="flex items-center space-x-4">
              <Image
                src={facebook}
                alt="facebook"
                className="w-5 h-5 cursor-pointer"
              />
              <Image
                src={twitter}
                alt="twitter"
                className="w-5 h-5 cursor-pointer"
              />
              <Image
                src={instagram}
                alt="instagram"
                className="w-5 h-5 cursor-pointer"
              />
              <Image
                src={linkedin}
                alt="linkedin"
                className="w-5 h-5 cursor-pointer"
              />
              <Image
                src={telegram}
                alt="telegram"
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
