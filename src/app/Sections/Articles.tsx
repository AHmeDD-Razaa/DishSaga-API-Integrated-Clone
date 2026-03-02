import Image from "next/image";
import React from "react";

export default function Articles() {
  return (
    <div className="mt-12.5 max-xl:p-2 container mx-auto">
      <div className="flex justify-between items-center mb-5 lg:mb-15">
        <h2 className="font-bold text-2xl lg:text-5xl text-[#18294C]">
          Cooking <span className="text-[#FF7A26]">Articles</span> and{" "}
          <span className="text-[#FF7A26]">Guides</span>
        </h2>

        <button className="flex text-[#FFFEFD] rounded-full px-3 lg:px-6 py-2 items-center bg-[#18294C]">
          <p className="lg:text-xl">See All Articles</p>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-12 xl:col-span-8 bg-[#FFFEFD] lg:p-8 rounded-xl">
          <div className="rounded-[20px] overflow-hidden">
            <img src="/images/img11.png" className="object-cover w-full  max-h-[330px]" alt="" />
          </div>

          <p className="font-bold lg:text-2xl md:text-4xl mt-6 mb-4 text-[#18294C]">
            17 Best Grilling Recipes for Beginner Cooks
          </p>

          <div className="flex gap-x-3 items-center">
            <img src="/images/photo.png" alt="" className="rounded-full" />
            <div>
              <p className="font-bold text-[#333333]">Joanne Roosevelt</p>
              <p className="text-[#333333]">17 July 2024</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 xl:col-span-4 bg-[#FFFEFD] py-6 lg:px-4 rounded-xl">
          <div className="grid md:grid-cols-2 xl:grid-cols-1 gap-6">


            <div className="flex max-lg:flex-col gap-6">
              <img className="rounded-[20px] object-cover min-w-45 max-h-51 " src="/images/img12.jpg" alt="" />
              <div>
                <p className="text-[#FF7A26] font-bold">STORY</p>
                <h3 className="text-[#18294C] font-bold md:text-xl mt-2 mb-3">
                  Global Culinary Adventures From Around the World
                </h3>
                <p className="text-[#333333] font-bold">
                  Michael Richard
                </p>
                <p className="text-[#333333]">
                  09 May 2023
                </p>
              </div>
            </div>

            <div className="flex max-lg:flex-col gap-6">
              <img src="/images/img13.jpg" alt="" className="rounded-[20px] object-cover min-w-45 max-h-51 " /> 
              <div>
                <p className="text-[#FF7A26] font-bold">TIPS</p>
                <h3 className="text-[#18294C] font-bold md:text-xl mt-2 mb-3">
                  How to Choose The Best Spices for Your Cooking
                </h3>
                <p className="text-[#333333] font-bold">
                  Laura Syahnaz
                </p>
                <p className="text-[#333333]">
                  21 February 2023
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}