import Image from "next/image";
import React from "react";

export default function Chicken() {
  return (
    <div className="max-xl:p-2">
      <div className="relative max-xl:p-2 max-lg:mt-8 mt-12.5 container lg:py-[60px] lg:px-10 mx-auto rounded-[20px] overflow-hidden bg-cover bg-[linear-gradient(to_right,rgba(24,41,76,0.2),rgba(24,41,76,0.8)),url('/images/grilled.jpg')]" >
        {/* <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#18294C]/80 to-[#18294C]"></div> */}
        <div className=" lg:ml-auto  max-w-full lg:max-w-[50%]">
          <div className="flex gap-x-4 lg:justify-end items-center mb-5 md:mb-10 lg:mb-[78px]">
            <button className="max-lg:p-2.5 px-5 py-[19px] rounded-full bg-[#EBDDBA]">
              <img src="/images/heart2.png" alt="" />
            </button>
            <button className="max-lg:p-2.5 px-5 py-[18px] rounded-full bg-[#FF7A26]">
              <img src="/images/vectorr.png" className="min-w-5 min-h-5" alt="" />
            </button>
          </div>
          <div className="xl:pl-28">
            <h2 className="font-Helvetica-bold font-bold text-2xl lg:text-[80px] lg:leading-[88px] text-white">
              Mediterranea <br className="max-lg:hidden" />
              <span className="text-[#FF7A26]"> Grilled </span> Chicken
            </h2>

            <p className="md:text-xl max-md:mt-5 md:mt-10 lg:mt-[3] mb-5 md:mb-10  max-lg:font-bold lg:mb-[120px] lg:leading-8 text-white">
              Indulge in the flavors of the Mediterranean with our succulent
              Grilled Chicken. Marinated in a blend of aromatic herbs, this dish
              is served with creamy tzatziki sauce for an exquisite experience.
            </p>
            <div className="flex max-lg:flex-col gap-x-3 lg:gap-x-10">

              <div className="flex items-center text-white gap-x-[13px]">
                <img
                  src="/images/Layerr.png"
                />
                <span>45 minutes</span>
              </div>

              <div className="pt-3 lg:pt-0 flex items-center text-white gap-x-[13px]">
                <img
                  src="/images/chef.png"
                  alt="Chef"
                />
                <span>Emily Parker</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

