import React, { useEffect, useRef } from 'react'
import { menu_list } from '../assets/assets'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const Exploremenu = ({ category, setCategory }) => {
    const containerRef = useRef(null)
    const headerRef = useRef(null)
    const scrollRef = useRef(null)

    useEffect(() => {
        gsap.from(headerRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
            },
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        })

        gsap.from('.menu-item', {
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 70%',
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'back.out(1.7)'
        })

        // Auto-scroll logic
        const scrollContainer = scrollRef.current
        let scrollAmount = 0
        let step = 1
        let isPaused = false

        const autoScroll = () => {
            if (scrollContainer && !isPaused) {
                scrollAmount += step
                if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                    step = -1 // Reverse
                } else if (scrollAmount <= 0) {
                    step = 1 // Forward
                }
                scrollContainer.scrollTo({
                    left: scrollAmount,
                    behavior: 'auto'
                })
            }
        }

        const interval = setInterval(autoScroll, 40)

        const onMouseEnter = () => isPaused = true
        const onMouseLeave = () => isPaused = false

        scrollContainer.addEventListener('mouseenter', onMouseEnter)
        scrollContainer.addEventListener('mouseleave', onMouseLeave)

        return () => {
            clearInterval(interval)
            if (scrollContainer) {
                scrollContainer.removeEventListener('mouseenter', onMouseEnter)
                scrollContainer.removeEventListener('mouseleave', onMouseLeave)
            }
        }
    }, [])

    return (
        <section ref={containerRef} id="menu" className="section-padding overflow-hidden bg-white relative">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

            <div className="food-app-container">
                <div ref={headerRef} className="max-w-[700px] mb-16 text-center mx-auto lg:text-left lg:mx-0">
                    <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Categories</span>
                    <h2 className="text-5xl md:text-6xl font-black mb-6 text-secondary tracking-tight">Explore Our Menu</h2>
                    <p className="text-text-muted text-lg leading-relaxed font-medium">
                        Discover a world of flavors. From fresh salads to hearty pastas, our curated menu
                        is designed to satisfy every craving.
                    </p>
                </div>

                <div
                    ref={scrollRef}
                    className="flex items-center gap-10 md:gap-16 overflow-x-auto pb-12 no-scrollbar mask-linear px-4"
                >
                    {menu_list.map((item, index) => (
                        <div
                            key={index}
                            onClick={() => setCategory(prev => prev === item.menu_name ? 'All' : item.menu_name)}
                            className="menu-item flex flex-col items-center cursor-pointer min-w-max group"
                        >
                            <div className={`
                relative p-1.5 rounded-full transition-all duration-500 transform group-hover:scale-110 shadow-2xl
                ${category === item.menu_name ? 'ring-4 ring-primary ring-offset-4 ring-offset-white' : 'hover:ring-4 hover:ring-primary/20 hover:ring-offset-2'}
              `}>
                                <img
                                    src={item.menu_image}
                                    alt={item.menu_name}
                                    className={`
                                        w-28 h-28 md:w-36 md:h-36 rounded-full object-cover transition-all duration-700
                                        ${category === item.menu_name ? 'rotate-0' : 'group-hover:rotate-12'}
                                    `}
                                />
                                {category === item.menu_name && (
                                    <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse"></div>
                                )}
                            </div>
                            <p className={`
                mt-6 text-sm font-black uppercase tracking-widest transition-all duration-300
                ${category === item.menu_name ? 'text-primary scale-110' : 'text-secondary/60 group-hover:text-primary group-hover:scale-105'}
              `}>
                                {item.menu_name}
                            </p>
                            <div className={`h-1 bg-primary rounded-full transition-all duration-500 mt-2 ${category === item.menu_name ? 'w-full' : 'w-0'}`}></div>
                        </div>
                    ))}
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-8"></div>
            </div>
        </section>
    )
}

export default Exploremenu