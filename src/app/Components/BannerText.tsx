import React from 'react'

export default function BannerText({text1, text2, text3}: {text1: string, text2: string, text3: string}) {
  return (
    <div className="px-2 container mx-auto pt-8 lg:pt-37.5 flex justify-between items-center mb-8 lg:mb-15">
                <h2 className="font-Helvetica-bold font-bold text-2xl lg:text-5xl text-[#18294C]">{text1} 
                    {text2 && <span
                        className="pl-2 text-[#FF7A26]">Recipes</span>}
                </h2>
                <button className="flex text-[#FFFEFD] gap-2  rounded-[100px] max-lg:p-2 px-6 py-2 items-center bg-[#18294C]">
                    <p className="text-sm lg:text-xl">{text3}</p>
                    <i className="fa-solid fa-chevron-right "></i>
                </button>
            </div>
  )
}
