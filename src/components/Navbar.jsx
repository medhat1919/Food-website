import React, { useEffect, useRef, useState, useContext } from 'react'
import gsap from 'gsap'
import { Link, useLocation } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../assets/assets'

const Navbar = ({ setLog }) => {
  const { cartItems } = useContext(ShopContext)
  const [active, setActive] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()

  const cartTotalItems = Object.values(cartItems).reduce((acc, curr) => acc + curr, 0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Basic GSAP entrance
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
  }, [])

  const navLinks = [
    { name: 'Home', path: '/', id: 'home' },
    { name: 'Specials', path: '/specials', id: 'specials' },
    { name: 'About', path: '/about', id: 'about' },
    { name: 'Contact', path: '/contact', id: 'contact' },
  ]

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    if (isMenuOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { x: '100%' },
        { x: 0, duration: 0.5, ease: 'power3.out' }
      )
      gsap.fromTo('.mobile-link',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.2 }
      )
    }
  }, [isMenuOpen])

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-4 left-0 right-0 z-50 transition-all duration-500 mx-4 md:mx-10 rounded-2xl ${isScrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'
          }`}
      >
        <div className="food-app-container flex justify-between items-center px-4 md:px-10">
          <Link to="/" className="flex items-center gap-2" onClick={() => setActive('home')}>
            <img src={assets.logo} alt="Logo" className="h-8 md:h-10 transition-transform hover:scale-105" />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.path}
                  className={`text-sm font-bold tracking-wide uppercase transition-all duration-300 relative group ${active === link.id ? 'text-primary' : 'text-secondary opacity-80 hover:opacity-100'
                    }`}
                  onClick={() => setActive(link.id)}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${active === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 md:gap-8">
            <Link to="/cart" className="relative group">
              <div className="p-2 rounded-full hover:bg-black/5 transition-colors">
                <img
                  src={assets.basket_icon}
                  alt="Cart"
                  className="h-6 w-6 transition-transform group-hover:scale-110"
                />
              </div>
              {cartTotalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-secondary text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  {cartTotalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setLog(true)}
              className="hidden md:block btn-primary py-2 px-6 text-sm shadow-lg shadow-primary/20"
            >
              Sign In
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm lg:hidden">
          <div
            ref={mobileMenuRef}
            className="absolute top-0 right-0 w-[80%] h-full bg-white shadow-2xl p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <img src={assets.logo} alt="Logo" className="h-8" />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-secondary hover:text-primary transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <ul className="space-y-6 flex-grow">
              {navLinks.map((link) => (
                <li key={link.id} className="mobile-link">
                  <Link
                    to={link.path}
                    className={`text-2xl font-bold transition-colors ${active === link.id ? 'text-primary' : 'text-secondary'}`}
                    onClick={() => {
                      setActive(link.id);
                      setIsMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setLog(true)
                setIsMenuOpen(false)
              }}
              className="btn-primary w-full py-4 text-lg justify-center mt-auto"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
