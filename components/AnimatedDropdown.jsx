"use client";
import React, { useState } from 'react'
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from 'lucide-react';
const AnimatedDropdown = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full ">
      <label className="text-xs absolute -top-2 bg-white px-1 left-3 text-[#020202] mb-1 block">{label}</label>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full cursor-pointer border border-gray-300 rounded-lg px-4 py-2 pt-3 flex justify-between items-center text-sm bg-white shadow-sm"
      >
        {value}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden text-sm"
          >
            {options.map((option, idx) => (
              <li
                key={idx}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className="px-4 py-2 cursor-pointer hover:bg-gray-100"
              >
                {option}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnimatedDropdown