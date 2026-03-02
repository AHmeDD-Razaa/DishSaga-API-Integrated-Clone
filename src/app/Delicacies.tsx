import React from 'react'

export default function Delicacies() {
  return (
    <div className="container mx-auto mt-7.5 rounded-[20px] p-2 lg:py-6 lg:pl-14 lg:pr-[140px] bg-[url(/images/bg.png)] bg-cover ">
                <div className="grid grid-cols-2 ">
                    <div className="col-span-2 lg:col-span-1  lg:pt-10">
                        <h2 className="text-[#EBDDBA] font-Helvetica-bold font-bold text-2xl md:text-4xl lg:text-[80px]">Adventure <br /> of
                            <span className="text-[#FF7A26]"> Delicacies</span>
                        </h2>
                        <p className="pt-2 pb-5 lg:pb-[152px] text-[#EBDDBA] lg:text-xl/[32px]">Unlock a world of variety
                            culinary
                            recipes and unleash <br /> className="max-lg:hidden"
                            your inner chef the easy way with Dishsaga.</p>
                        <button
                            className="cursor-pointer flex gap-x-2 items-center max-lg:py-2 max-lg:px-3 px-4 py-3 bg-[#FF7A26] rounded-[100px]" >
                            <p className="text-[#FFFEFD]">Explore Recipes</p>
                            <img src="/images/Vector (3).png" className="p-1.5 bg-[#FFFEFD] rounded-full border-[#FFFEFD]" alt=""/>
                        </button>
                    </div>
                    <div className="col-span-2  flex  items-center lg:col-span-1 max-lg:pt-6 lg:ml-auto">
                        <img src="/images/Group 7.png" className="" alt=""/>
                    </div>
                </div>
            </div>
  )
}
