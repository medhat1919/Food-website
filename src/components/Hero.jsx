import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { assets } from '../assets/assets'

const Hero = () => {
  const heroRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)
  const shapesRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } })

    tl.fromTo(textRef.current.children,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15 }
    )
      .fromTo(imageRef.current,
        { scale: 0.9, opacity: 0, rotate: -5 },
        { scale: 1, opacity: 1, rotate: 0, duration: 2 },
        "-=1.2"
      )
      .fromTo('.floating-shape',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.6, stagger: 0.2, duration: 1 },
        "-=1.5"
      )

    // Floating animation for image
    gsap.to(imageRef.current, {
      y: 20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative section-padding bg-background overflow-hidden min-h-[90vh] flex items-center pt-32 lg:pt-20"
    >
      {/* Decorative background elements */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none -z-10">
        <div className="floating-shape absolute top-[10%] right-[10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="floating-shape absolute bottom-[10%] left-[5%] w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="food-app-container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div ref={textRef} className="z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary font-bold tracking-wider uppercase text-xs">
              Fastest Food Delivery in Town
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1] tracking-tight">
            Craving for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
              True Flavors?
            </span>
          </h1>

          <p className="text-text-muted text-xl mb-12 max-w-[550px] mx-auto lg:mx-0 leading-relaxed font-medium">
            Experience the culinary excellence of world-class chefs delivered directly to your doorstep. Fresh ingredients, exquisite taste.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <a href="#menu">
              <button className="btn-primary py-4 px-10 text-base shadow-2xl shadow-primary/30 group">
                Browse Menu
                <svg className="transition-transform group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </a>
            <Link to="/about" className="flex items-center gap-4 text-secondary font-bold cursor-pointer group">
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white shadow-xl group-hover:bg-primary group-hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              </div>
              <span>How it works</span>
            </Link>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-12 w-12 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform">
                  <img src={assets[`food_${i + 4}`] || assets[`food_${i}`]} alt="User" className="h-full w-full object-cover" />
                </div>
              ))}
              <div className="h-12 w-12 rounded-full border-4 border-white bg-primary flex items-center justify-center text-white text-xs font-bold shadow-lg">
                +2k
              </div>
            </div>
            <div className="text-left">
              <div className="flex text-accent mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="text-sm font-bold text-secondary">
                Our customers love us! <span className="text-text-muted font-medium">(4.9/5)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
          <div ref={imageRef} className="relative z-10 w-full max-w-[600px] mx-auto overflow-visible">
            <div className="relative">
              <img
                src={assets.header_img}
                alt="Delicious Food"
                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] scale-110"
              />
              {/* Animated Floating Badges */}
              <div className="absolute top-[10%] -left-10 glass p-4 rounded-2xl flex items-center gap-4 animate-float hidden md:flex min-w-[180px]">
                <div className="bg-primary/20 p-2 rounded-xl">
                  <span className="text-primary text-2xl font-black">🔥</span>
                </div>
                <div>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-tighter">Hot Deals</p>
                  <p className="text-sm font-black text-secondary">50% Off Today</p>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 glass p-5 rounded-2xl flex items-center gap-4 shadow-2xl hidden md:flex min-w-[200px]">
                <div className="bg-green-500/20 p-3 rounded-xl">
                  <span className="text-green-600 text-2xl">🌱</span>
                </div>
                <div>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-tighter">Healthy Choice</p>
                  <p className="text-sm font-black text-secondary">100% Organic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero