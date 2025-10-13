import React from 'react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {

    const footer = useRef()

    useEffect(() => {gsap.from(footer.current, 
        {scrollTrigger: {
            trigger: (footer.current),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            stagger: 0.5
        }
        })
        gsap.from('.hed', {
            x: -100,
           opacity: 0,
           duration: 1.5,
           ease: 'easeInOut',
           scrub: true
            })
        
        
        
        gsap.from('.med', {
            x: -100,
           opacity: 0,
           duration: 1.5,
           ease: 'easeInOut',
           scrub: true
            })
        
        gsap.from('.last', {
            x: -100,
           opacity: 0,
           duration: 1.5,
           ease: 'easeInOut',
           scrub: true
            })},


         [])
  return (
    <div id='contact' ref={footer}
     className='mr-[-100px]  ml-[-100px]  flex flex-col lg:grid   lg:grid-cols-3 h-[100%] bg-black'>
        
        <div className='hed ml-[100px] mt-20'>
            <img src="/logo.png" alt="" />
            <p className='text-white mt-6 w-[300px] md:w-[500px]'>Discover your next delicious meal. Our menu features fresh, vibrant salads, expertly crafted sandwiches, and comforting pasta classics. Quick, satisfying food delivered right to your door. Explore the taste today.</p>
 <div className='flex gap-5 mt-10  transition-all duration-500'>
    <img className='hover:scale-117 cursor-pointer' src="/twitter_icon.png" alt="" />
    <img className='hover:scale-117 cursor-pointer' src="/facebook_icon.png" alt="" />
    <img className='hover:scale-117 cursor-pointer' src="/linkedin_icon.png" alt="" />
 </div>
        </div>

        <div className='med ml-[100px] lg:ml-[160px] mt-23'>
            <h1 className='text-white text-2xl font-bold'>Company</h1>
            <ul className='list-none transition-all duration-500'>
                <li className='text-white mt-5 hover:scale-110 cursor-pointer '>About</li>
                <li className='text-white mt-5 hover:scale-110 cursor-pointer'>Contact</li>
                <li className='text-white mt-5 hover:scale-110 cursor-pointer'>Blog</li>
                <li className='text-white mt-5 hover:scale-110 cursor-pointer'>Careers</li>
            </ul>
        </div>
        
<div className='last ml-[90px] mt-23 text-white '>
    <h1 className='text-2xl font-bold'>Get in touch</h1>
    <p className='mt-5'>01270212562</p>
    <p className='mt-5'>medhatmoris90@gmail.com</p>
</div>

         </div>
  )
}

export default Footer