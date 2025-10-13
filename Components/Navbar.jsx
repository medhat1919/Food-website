import React from 'react'
import gsap from 'gsap'
import { useEffect, useRef , useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({ setLog}) => {

    const nav = useRef()

    useEffect(() => {
        gsap.from(nav.current, {
            y: -100,
            opacity: 0,
            duration: 1.5,
            ease: 'easeInOut'
        })
    }, [])

const [open, setOpen] = useState('Home')

  return (
    <div ref={nav} className='flex justify-between items-center  mt-10'>
        <div>
            <Link to="/">             <img src="/logo.png" alt="" />
</Link>
        </div>
        <ul className='hidden lg:flex gap-10 cursor-pointer'>
         <Link to="/" >  <li  onClick={() => setOpen('Home')} className={`text-xl  ${open === 'Home' ? 'border-b-2 border-black' : ''}`}>Home</li></Link> 
          <a href="#menu"> <li onClick={() => setOpen('Menu')} className={`text-xl ${open === 'Menu' ? 'border-b-2 border-black' : ''}`}>Menu</li></a> 
         <a href="#mobile">   <li onClick={() => setOpen('Mobile App')} className={`text-xl ${open === 'Mobile App' ? 'border-b-2 border-black' : ''}`}>Mobile App</li></a>
      <a href="#contact">      <li onClick={() => setOpen('Contact')} className={`text-xl ${open === 'Contact' ? 'border-b-2 border-black' : ''}`}>Contact</li></a>
        </ul>
        
        <div className='flex gap-10  items-center'>
                         <div className='relative'>
                            <Link to="/cart"> 
                                        <img className=' h-[25px] cursor-pointer  ml-10 md:ml-0' src="basket_icon.png" alt="" />
</Link>
            <div className='absolute top-[-10px] right-[-1px] bg-red-600 text-white rounded-full w-[10px] h-[10px] flex justify-center items-center text-sm'></div>
            </div>
             <button onClick={() => setLog(true)} className='border-1 border-black cursor-pointer py-3 px-6 rounded-3xl' >sign in</button>
        </div>
        
        
         </div>
  )
}

export default Navbar