import React from 'react'
import Box from '../Components/Box'

export default async function Recipies() {

  const res = await fetch(
    "https://staging-api.dishsaga.com/api/v1/users/recipe/get-all",
    { cache: "no-store" }
  )

  const result = await res.json()
  const services = result?.data || []

  return (
    <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 max-lg:gap-5 gap-15">
      {services
        .filter((item: any) => item.title).slice(0,6).map((item: any, index: number) => (
          <Box
            key={index}
            image={item.images?.[0]?.image || ""}
            categoryName={item.categories?.[0]?.categoryName || ""}
            title={item.title}
            averageRating={item.averageRating || 0}
            isLocked={item.lock}
          />
        ))}
    </div>
  )
}