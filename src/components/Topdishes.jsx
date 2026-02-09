import React, { useEffect, useRef } from 'react'
import { food_list } from '../assets/assets'
import ProductCard from './ProductCard'
import gsap from 'gsap'

const Topdishes = ({ category }) => {
  const containerRef = useRef(null)

  useEffect(() => {
    // Refresh ScrollTrigger when category changes to ensure correct positioning
    // gsap.delayedCall(0.1, () => ScrollTrigger.refresh());
  }, [category])

  return (
    <section id="dishes" className="section-padding bg-background">
      <div className="food-app-container">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Top Dishes Near You</h2>
            <p className="text-text-muted">Handpicked favorites that our customers love.</p>
          </div>
          <div className="hidden md:block">
            <span className="text-sm font-bold bg-primary/10 text-primary px-4 py-2 rounded-full capitalize">
              {category} Products
            </span>
          </div>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10"
        >
          {food_list.map((food, index) => {
            if (category === 'All' || food.category === category) {
              return (
                <ProductCard
                  key={food._id}
                  id={food._id}
                  name={food.name}
                  price={food.price}
                  image={food.image}
                  description={food.description}
                  category={food.category}
                />
              )
            }
            return null
          })}
        </div>

        {food_list.filter(f => category === 'All' || f.category === category).length === 0 && (
          <div className="py-20 text-center">
            <p className="text-xl text-text-muted">No dishes found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Topdishes