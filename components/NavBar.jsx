"use client"
import Image from "next/image";
import React, { useState } from "react";
import logo from "../public/Images/navbar/logo.png";
import apps from "../public/Images/navbar/apps.png";
import chat from "../public/Images/navbar/chat-information.png";
import home from "../public/Images/navbar/home 04.png";
import id from "../public/Images/navbar/id card.png";
import interactive from "../public/Images/navbar/interactive.png";
import love from "../public/Images/navbar/love.png";
import notification from "../public/Images/navbar/notification 03.png";
import shopping from "../public/Images/navbar/shopping bag.png";
import user from "../public/Images/navbar/user.png";
import { IoIosArrowDown } from "react-icons/io";
import { IoMenu } from "react-icons/io5";
import { HiOutlineX } from "react-icons/hi";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white mx-auto flex items-center justify-between px-4 py-3 lg:w-[80%] md:w-[90%] w-full">
  
  {/* Logo */}
  <div className="flex items-center gap-6">
    <Image src={logo} alt="logo-icon" className="h-9 w-13" />

    {/* Desktop Links */}
    <ul className="hidden lg:flex items-center gap-5">
      <li className="flex items-center gap-1 cursor-pointer">
        <Image src={home} alt="home-icon" />
        <span className="text-[#8A8A8A] text-[14px]">Home</span>
      </li>
      <li className="flex items-center gap-1 cursor-pointer">
        <Image src={apps} alt="apps-icon" />
        <span className="text-[#8A8A8A] text-[14px]">Our Category</span>
      </li>
      <li className="flex items-center gap-1 cursor-pointer">
        <Image src={interactive} alt="interactive-icon" />
        <span className="text-[#8A8A8A] text-[14px]">About Us</span>
      </li>
      <li className="flex items-center gap-1 cursor-pointer">
        <Image src={id} alt="id-icon" />
        <span className="text-[#8A8A8A] text-[14px]">Contact Us</span>
      </li>
      <li className="flex items-center gap-1 cursor-pointer">
        <Image src={chat} alt="chat-icon" />
        <span className="text-[#8A8A8A] text-[14px]">FAQs</span>
      </li>
    </ul>
  </div>

  {/* Right Icons */}
  <div className="flex items-center gap-4">
    <Image src={shopping} alt="shopping-icon" className="w-6 h-6" />
    <Image src={notification} alt="notification-icon" className="w-6 h-6 hidden sm:block" />
    <Image src={love} alt="love-icon" className="w-6 h-6 hidden md:block" />

    {/* Language */}
    <div className="hidden md:flex items-center gap-1 cursor-pointer">
      <span className="font-medium text-[14px]">EN</span>
      <IoIosArrowDown />
    </div>

    {/* User */}
    <div className="hidden md:flex items-center gap-1 cursor-pointer">
      <Image src={user} alt="user-icon" className="w-6 h-6" />
      <IoIosArrowDown />
    </div>

    {/* Hamburger */}
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="lg:hidden text-2xl"
    >
      {isOpen ? <HiOutlineX />: <IoMenu />}
    </button>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <div className="absolute top-full left-0 w-full bg-white shadow-md lg:hidden">
      <ul className="flex flex-col gap-4 p-4">
        <li className="cursor-pointer">Home</li>
        <li className="cursor-pointer">Our Category</li>
        <li className="cursor-pointer">About Us</li>
        <li className="cursor-pointer">Contact Us</li>
        <li className="cursor-pointer">FAQs</li>
      </ul>
    </div>
  )}
</nav>

  );
};

export default NavBar;
