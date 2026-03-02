"use client"

import React from "react"
import ReactStars from "react-stars"

interface BoxProps {
  image: string
  categoryName: string
  title: string
  averageRating: number
  isLocked: boolean
}

export default function Box({
  image,
  categoryName,
  title,
  averageRating,
  isLocked
}: BoxProps) {

  const ratingchanged = (newRating: number) => {
    console.log("New Rating:", newRating)
  }

  return (
    <div className="bg-white max-xl:p-2 rounded-lg overflow-hidden">

      <div className="relative ">
        <img
          src={image}
          className={`mb-2.5 w-full rounded-t-2xl h-[220px] object-cover ${isLocked ? "blur-sm" : ""}`}
          alt={title}
        />

        {isLocked && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40">
            <button className="p-2 lg:p-[18px] bg-[#FF7A26] rounded-full mb-2 lg:mb-[15px]">
              <img
                src="/images/open-lock 2.png"
                className="max-lg:max-w-10 max-lg:max-h-10"
                alt=""
              />
            </button>
            <p className="text-white font-semibold md:text-center lg:text-xl">
              Unlock This Recipe via Patreon
            </p>
          </div>
        )}
      </div>

      <div className="lg:px-[26px] pt-[18px] pb-4">
        <p className="mb-2.5 text-[#606060]">{categoryName}</p>

        <p className="mb-2 lg:mb-5 lg:text-lg text-[#18294C] font-bold">{title}</p>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">

            <span className="text-xl font-bold text-[#18294C]">
              {averageRating || 3}
            </span>

            <ReactStars
              count={5}
              value={averageRating || 3}
              size={20}
              color2={"#ffd700"}
              half={true}
            />
          </div>
          <button className="flex rounded-full p-2.5 border bg-[#FF7A26] border-[#FF7A26]">
            <img src="/images/Vector (1).png" alt="" />
          </button>
        </div>
      </div>
    </div>
  )
}