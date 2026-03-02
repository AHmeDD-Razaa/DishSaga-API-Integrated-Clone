import React from 'react'
import Category from '../Components/Category'

export default async function   () {
    const res = await fetch(
    "https://staging-api.dishsaga.com/api/v1/users/recipe/get-all",
    { cache: "no-store" }
  )

  const categories = await res.json()
  console.log("Categories:", categories )
  const category = categories?.data || []
  return (
    <div className="max-lg:p-2 container mx-auto  grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-6 lg:grid-cols-3 max-lg:gap-5 gap-9">
     {category.slice(0,6).map((item: any, index: number) => (
             <Category
               key={index}
               image={item.images?.[0]?.image || ""}
               categoryName={item.categories?.[0]?.categoryName || ""}
             />
           ))}
    </div>
  );
}
