"use client";
import { useState } from "react";
import star from "../public/Images/star.png";
import chat from "../public/Images/chat 01.png";
import stars from "../public/Images/stars.png";
import Image from "next/image";
import Layer_1 from "../public/Images/Layer_1.png"
const RatingReviews = () => {
  const reviewsdata = [
    {
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit amet, consectetuer adipiscing elit, sed",
    },
  ];

  const [reviews] = useState({
    breakdown: [
      { stars: 5, percent: 67 },
      { stars: 4, percent: 15 },
      { stars: 3, percent: 6 },
      { stars: 2, percent: 3 },
      { stars: 1, percent: 9 },
    ],
    rating: 4.5,
  });

  return (
    <div className=" mx-auto mt-7 bg-white">
      {/* title */}
      <div className="mb-5">
        <h2 className="md:text-2xl text-base font-semibold">Rating & Reviews</h2>
        <span className="block h-1 w-10 rounded-full bg-[#BE968E]"></span>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Rating Score */}
        <div className="flex md:mx-0 mx-auto items-baseline gap-2">
          <span className="text-[120px] font-bold">{reviews.rating}</span>
          <span className="text-gray-500 text-xl">/5</span>
        </div>

        {/* Star Breakdown */}
        <div className="flex-1 space-y-2 md:ml-5 ml-0">
          {reviews.breakdown.map((item) => (
            <div key={item.stars} className="flex items-center gap-2">
              <Image src={star} alt="star-icon" className="w-5 h-5" />
              <span className="w-5 text-sm text-gray-600">{item.stars}</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-[#b58e84]" // match color from screenshot
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
              <span className="w-10 text-right text-sm text-gray-600">
                %{item.percent}
              </span>
            </div>
          ))}
        </div>

        {/* Total Reviews + Button */}
        <div className="md:flex hidden flex-col items-center gap-2 w-[30%]">
          <p className="text-base text-[#545454]">Total Reviews</p>
          <span className="text-[60px] font-bold leading-none">3.0k</span>
          <button className="bg-[#b58e84] cursor-pointer flex items-center text-base font-medium justify-center gap-1 text-white px-4 py-2.5 rounded-xl hover:opacity-90 transition">
            Add Comment
            <Image src={chat} alt="chat-icon" className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="w-[95%]">
        {reviewsdata.map((item, index) => (
          <div
            key={index}
            className={`${index !== 3 && "border-b"} border-gray-200 py-6`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                <Image src={stars} alt="stars-icon" className="w-24 h-4" />
              </div>

              <span className="text-sm font-medium text-[#545454]">
                {item.date}
              </span>
            </div>

            <p className="mt-4  md:text-base text-[12px] text-[#020202] leading-relaxed">
              {item.comment}
            </p>
          </div>
        ))}
        <div className="flex items-center justify-center relative">
          <Image src={Layer_1} alt="Layer_1" className="absolute left-0 md:-top-5 top-28 md:w-fit md:h-fit w-14 h-10"/>
          <div className="flex justify-center mt-4">
            <button className="rounded-xl bg-gray-100 md:px-6 px-10 cursor-pointer md:py-2 py-3 text-sm text-[#BE968E] hover:bg-gray-200 transition">
              View More Comments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingReviews;
