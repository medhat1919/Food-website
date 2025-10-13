import React from 'react'
 import { menu_list } from '../src/assets/assets'
 import { useState, useEffect, useRef } from 'react'
 import gsap from 'gsap'
  import { ScrollTrigger } from 'gsap/all'
  
  gsap.registerPlugin(ScrollTrigger)
 
  const Exploremenu = ({ setCategory}) => {
const [menu, setMenu] = useState('0')

const explore = useRef()

useEffect(() => {gsap.timeline(explore.current, {
   scrollTrigger: {
       trigger: (explore.current),
       start: 'top center',
       end: 'bottom top',
       scrub: true

   }
})
gsap.from(explore.current, {
     y: -100,
    opacity: 0,
    duration: 1.5,
    ease: 'easeInOut',
    scrub: true
})
gsap.from('.main', {
     x: -100,
    opacity: 0,
    duration: 1.5,
    ease: 'easeInOut',
    scrub: true
})
  
     
}, [])
    
  return (
    <div id='menu' ref={explore} className=' mt-20  gap-[20px] mb-20'>
        <h1 className='main text-4xl font-extrabold'>Explore Our Menu</h1>
        <p className='text-gray-400 md:w-[500px] lg:w-[800px] mt-6'>Choose from a diverse menu of delectable dishes crafted with finest ingredients and expertly prepared by our talented chefs.</p>
        <div className='   flex items-center justify-between gap-[30px] mt-5 overflow-x-scroll md:overflow-x-hidden'>
            {menu_list.map((item, index) => (
                <div onClick={() => setCategory((prev) => (prev === item.menu_name ? "All" : item.menu_name))}  key={index} className= 'flex flex-col items-center cursor-pointer' >
                    <img onClick={() => setMenu(index)} className={menu === index ? ' p-1 border-3 border-red-800 rounded-full' : ''} src={item.menu_image} alt="" />
                    <h1 className={`mt-1 font-bold ${menu === index ? 'text-black' : 'text-gray-400'}`}>{item.menu_name}</h1>
                </div>
            ))}
        </div>
<hr className='mt-10 text-gray-300' />
    </div>
  )
}

export default Exploremenu