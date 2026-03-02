import Image from "next/image";
import React from "react";

export default function Footer() {
  return (
    <div className="max-lg:p-2">
        <div
      className=" container mx-auto mb-5 mt-12.5 lg:mb-11 overflow-hidden max-xl:px-2 max-lg:py-2 rounded-[20px] bg-[url(/images/bg.png)] bg-cover lg:p-10">
      <div className="grid grid-cols-12">

        <div className="col-span-12 lg:col-span-5 max-md:mb-5 md:mb-10">
          <img src="/images/dish.svg" className="pb-5" />

          <p className="lg:leading-6 text-white pb-5 lg:pb-[180px]">
            Join Dishsaga now and embark on a culinary journey to
            <br className="max-lg:hidden" /> explore, create, and savor amazing recipes!
          </p>

          <p className="lg:leading-6 text-white">
            Copyright © 2024 TeamX. All rights reserved.
          </p>
        </div>

        <div className="lg:ml-auto lg:col-span-7 col-span-12">

          <div className="flex max-md:flex-col md:justify-between lg:gap-x-20 pb-16">

            <ul className="mb-5">
              <li className="font-bold lg:text-xl text-[#F7AF31] lg:leading-8 pb-3 lg:pb-6">
                Company
              </li>
              <li className="pb-4 text-[#C5C9D2]">Home</li>
              <li className="pb-4 text-[#C5C9D2]">About Us</li>
              <li className="pb-4 text-[#C5C9D2]">Blogs</li>
              <li className="text-[#C5C9D2]">Recipes Owner</li>
            </ul>

            <ul className="mb-5">
              <li className="font-bold lg:text-xl text-[#F7AF31] lg:leading-8 pb-3 lg:pb-6">
                Support
              </li>
              <li className="pb-4 text-[#C5C9D2]">FAQ</li>
              <li className="pb-4 text-[#C5C9D2]">Membership</li>
              <li className="pb-4 text-[#C5C9D2]">User Policy</li>
              <li className="text-[#C5C9D2]">Contact Us</li>
            </ul>

            <ul>
              <li className="font-bold lg:text-xl text-[#F7AF31] lg:leading-8 pb-3 lg:pb-6">
                Contact
              </li>
              <li className="pb-4 text-[#C5C9D2]">Phone Number</li>
              <li className="pb-4 text-[#C5C9D2]">Email Address</li>
              <li className="pb-4 text-[#C5C9D2]">Social Media</li>
              <li className="text-[#C5C9D2]">Company Location</li>
            </ul>

          </div>

          <div className="flex gap-x-5 items-center justify-between">
            <input
              type="text"
              placeholder="Enter your email address ..."
              className="text-white border-b border-b-white max-lg:text-sm max-lg:ml-2 md:w-[40%] lg:w-full w-full outline-none bg-transparent"
            />

            <button className="bg-[#FF7A26] md:p-3 p-2 lg:px-6 py-2 rounded-[100px] cursor-pointer">
              <p className="text-white">Subscribe</p>
            </button>
          </div>

        </div>
      </div>
    </div>
    </div>
    
  );
}