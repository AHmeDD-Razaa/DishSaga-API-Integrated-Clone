import React from 'react'
interface categoryProps{
    image: string
    categoryName: string
}

export default function Category({image,categoryName}:categoryProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      
      <div className="relative  rounded-2xl overflow-hidden shadow-md w-full">
        <img 
          src={image}   
          className="object-cover  w-full h-50 "
          alt={categoryName}
        />
      </div>

      <h3 className="text-lg font-semibold text-gray-700">
        {categoryName}
      </h3>
    </div>
  )
}