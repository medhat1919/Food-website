import React from 'react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'

const Hero = () => {

    const menu = useRef()

    useEffect(() => {
        gsap.from(menu.current, {
            x: -100,
            opacity: 0,
            duration: 1.5,
            ease: 'easeInOut',
            stagger: 0.5,
             
        })
    })
  return (
    <div ref={menu} className='flex flex-col w-[350px] sm:w-[600px] md:w-[100%] lg:h-[550px] mt-20 bg-[url(/header_img.png)] rounded-2xl object-cover bg-cover'> 
    
    <h1 className='text-xl md:text-4xl lg:text-7xl text-white font-bold w-[660px] ml-10 mt-20'>Order Your Favorite Food Here</h1>
    <p className='text-md text-white w-[300px] md:w-[660px] ml-10 mt-5'>Choose from a devirse menu a dellectable araay of dishies crafted with finest ingredients and expertly prepared by our talented chefs.
         Our mission is to provide you with a delightful dining experience that will leave you craving for more.   </p>
    <button className='bg-white cursor-pointer text-black w-[200px] h-[50px] ml-10 mt-10 rounded-3xl hover:bg-black hover:text-white
     hover:border-2 hover:border-white hover:scale-105 hover:duration-300 hover:ease-in'>View Menu</button>
    </div>
  )
}

export default Hero