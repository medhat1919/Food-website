import React, { useContext, useRef, useEffect } from 'react'
import { ShopContext } from '../Context/ShopContext'
import gsap from 'gsap'
import { assets } from '../assets/assets'

const ProductCard = ({ name, price, image, description, id }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(ShopContext)
  const cardRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    const image = imageRef.current

    const onMouseEnter = () => {
      gsap.to(image, { scale: 1.1, duration: 0.5, ease: 'power2.out' })
      gsap.to(card, { y: -10, duration: 0.3, ease: 'power2.out' })
    }

    const onMouseLeave = () => {
      gsap.to(image, { scale: 1, duration: 0.5, ease: 'power2.out' })
      gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' })
    }

    card.addEventListener('mouseenter', onMouseEnter)
    card.addEventListener('mouseleave', onMouseLeave)

    return () => {
      card.removeEventListener('mouseenter', onMouseEnter)
      card.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 border border-slate-100 flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          ref={imageRef}
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700"
        />

        <div className="absolute top-4 right-4 z-20">
          {!cartItems[id] ? (
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(id); }}
              className="h-12 w-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl hover:bg-primary group/btn transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg className="h-6 w-6 text-primary group-hover/btn:text-white transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md rounded-2xl p-1.5 shadow-xl border border-white">
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); removeFromCart(id); }}
                className="h-8 w-8 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300 cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" /></svg>
              </button>
              <span className="text-sm font-black min-w-[20px] text-secondary text-center">
                {cartItems[id]}
              </span>
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(id); }}
                className="h-8 w-8 bg-primary/10 text-primary rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              </button>
            </div>
          )}
        </div>

        {/* Category Badge overlay on hover */}
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-lg">
            {description.split(' ')[0]}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-transparent to-slate-50/30">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-lg font-black text-secondary leading-tight group-hover:text-primary transition-colors">{name}</h3>
        </div>

        <p className="text-text-muted text-sm line-clamp-2 mb-6 flex-grow font-medium leading-relaxed">
          {description}
        </p>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-black text-secondary">
            <span className="text-primary text-sm font-bold align-top mr-0.5">$</span>
            {price}
          </span>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 rounded-xl">
            <span className="text-accent text-xs">★</span>
            <span className="text-xs font-black text-secondary">4.8</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard