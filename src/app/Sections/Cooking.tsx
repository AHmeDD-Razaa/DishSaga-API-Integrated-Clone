import Image from "next/image";
import React from "react";

export default function Cooking() {
  return (
    <div className="max-lg:p-2" >
         <div
      className="lg:mt-38.5 mt-5 max-lg:p-2 rounded-[20px] container mx-auto lg:py-[94px] lg:pl-[50px] max-lg:p-2 bg-[url(/images/img14.png)] bg-cover mb-5 lg:mb-12"
    >
      <div className="relative">
        <h2 className="text-[#EBDDBA] font-bold lg:text-[80px] lg:leading-[88px] mb-5 lg:mb-[114px]">
          Experts In <br className="max-lg:hidden" />
          <span className="text-[#FF7A26]">Cooking!</span>
        </h2>

        <div
          className="max-md:w-[260px] lg:absolute  bg-[#75E3DB] rounded-[20px] border border-[#FFFEFD] p-4 max-w-[313px] min-h-[152px]  lg:left-[380px] lg:top-[102px]"
        >
          <p className="font-medium leading-6 text-[#18294C]">
            We care about what we eat. We know you do too. Through
            flavor-packed recipes and science-backed journalism, we inform,
            empower and inspire readers to live their best lives.
          </p>
        </div>

        <button
          className="max-lg:mt-5 text-sm flex items-center gap-x-2 lg:py-3 lg:px-3 p-1.5 bg-[#FF7A26] rounded-[100px]"
        >
          <span className="text-[#FFFEFD]">Explore Recipes</span>
          <img src="/images/group 20.png" className="inline-block " />
        </button>
      </div>
    </div>
    </div>
   
  );
}