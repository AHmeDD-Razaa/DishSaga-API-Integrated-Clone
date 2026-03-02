"use client";
import React, { useState } from 'react'
import DishSaga from './DishSaga'
import Heart from './Heart'

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='max-xl:px-2 container flex items-center justify-between mx-auto pt-5 lg:pt-[47px]'>
            <div className='max-lg:max-w-[120px]'> <DishSaga /> </div>
            <ul className='hidden text-[18px] text-#333333 font-[400px]  2xl:flex gap-x-10 '>
                <li><a href="">Home</a></li>
                <li><a href="">Healthy Recipes</a></li>
                <li><a href="">Special Occasions</a></li>
                <li><a href="">Meals</a></li>
                <li>
                    <a href=""> <span> Other Pages </span>  <i className="fa-solid fa-chevron-down"></i> </a>
                </li>
            </ul>

            <div className="flex  max-lg:ml-4">
                <button className="flex items-center gap-x-[5px] max-lg:hidden  ">
                    <i className="fa-solid fa-globe text-[20px]"></i>
                    <p className="text-[#18294C] text-lg">AR</p>
                </button>
                <input type="text" placeholder="Search..."
                    className="max-lg:hidden ml-[15px] flex items-start w-30 lg:min-w-[180px] py-2 pl-5 rounded-[100px] bg-[#F7F7F7] border border-[#F7F7F7] text-[#8C8C8C] outline-0" />
                <button className="max-lg:hidden flex rounded-full min-w-[47px] p-3  bg-[#F7F7F7] border border-[#F7F7F7]">
                    <img src="/images/Vector.png" alt="" />
                </button>
                <Heart />
                <button
                    className="max-lg:hidden ml-[15px] flex rounded-full  p-3 border min-w-[47px] bg-[#18294C] border-[#18294C]">
                    <img src="/images/Vector (2).png" alt="" />
                </button>
            </div>
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden"
            >
                <i className="fa-solid fa-bars cursor-pointer text-2xl"></i>
            </button>

            <div
                className={`fixed top-0 ${isOpen ? "left-0" : "-left-full"
                    } h-screen w-[250px] text-white bg-[#18294C] pt-[50px] pl-[30px] transition-all duration-300`}
            >
                <ul className="p-5 text-xl relative">

                    <li>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute right-[25px] top-0 text-3xl text-white"
                        >
                            &times;
                        </button>
                    </li>
                    <li className="mb-4"><a href="#">Home</a></li>
                    <li className="mb-4"><a href="#">Healthy Recipes</a></li>
                    <li className="mb-4"><a href="#">Special Occasions</a></li>
                    <li className="mb-4"><a href="#">Meals</a></li>
                    <li><a href="#">Other Pages</a></li>
                </ul>
            </div>
        </div>

    )
}
