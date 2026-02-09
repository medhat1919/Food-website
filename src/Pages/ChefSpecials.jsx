import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { assets, food_list } from '../assets/assets'

gsap.registerPlugin(ScrollTrigger)

const ChefSpecials = () => {
    const headerRef = useRef(null)
    const itemsRef = useRef([])

    // Selection of premium dishes for specials
    const specials = [
        food_list[3],  // Chicken Salad
        food_list[6],  // Chicken Rolls
        food_list[9],  // Fruit Ice Cream
        food_list[15], // Bread Sandwich
        food_list[19], // Sliced Cake
        food_list[27]  // Chicken Pasta
    ]

    useEffect(() => {
        // Entrance animation for header
        gsap.fromTo(headerRef.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }
        )

        // Staggered reveal for special items
        itemsRef.current.forEach((item, index) => {
            gsap.fromTo(item,
                { y: 50, opacity: 0, scale: 0.9 },
                {
                    y: 0, opacity: 1, scale: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                    }
                }
            )
        })
    }, [])

    return (
        <div className="min-h-screen bg-background pt-10">
            {/* Hero Section for Specials */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-secondary/80 z-10"></div>
                    <img
                        src={assets.header_img}
                        alt="Chef Specials Background"
                        className="w-full h-full object-cover scale-110 blur-sm"
                    />
                </div>

                <div ref={headerRef} className="relative z-20 text-center text-white px-4">
                    <span className="text-primary font-bold tracking-[0.3em] uppercase mb-4 block animate-pulse">
                        Exclusive Selection
                    </span>
                    <h1 className="text-5xl md:text-8xl font-extrabold mb-6 leading-tight">
                        Chef's <span className="text-primary">Signature</span> Series
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-medium">
                        A journey through exceptional flavors, curated by our master chefs using the season's finest ingredients.
                    </p>
                </div>
            </section>

            {/* Specials Grid */}
            <section className="section-padding">
                <div className="food-app-container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {specials.map((item, index) => (
                            <div
                                key={item._id}
                                ref={el => itemsRef.current[index] = el}
                                className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
                            >
                                <div className="relative h-72 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-primary text-white font-bold py-2 px-6 rounded-full shadow-lg">
                                        ${item.price}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-2xl font-bold text-secondary">{item.name}</h3>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <span key={star} className="text-primary text-xs">★</span>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-text-muted leading-relaxed mb-6">
                                        {item.description}. Experience the perfect blend of tradition and culinary innovation.
                                    </p>
                                    <button className="w-full py-4 bg-secondary text-white font-bold rounded-2xl hover:bg-primary transition-colors duration-300 flex items-center justify-center gap-3">
                                        Order Special
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="bg-secondary text-white py-24 relative overflow-hidden mt-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="food-app-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-snug text-white">
                            Cultivating Excellence <br />In Every <span className="text-primary">Bite.</span>
                        </h2>
                        <p className="text-white/70 text-lg leading-relaxed mb-8">
                            We believe that great food starts with great respect for the ingredients. Our chefs work closely with local farmers to bring you farm-to-table freshness in every signature dish.
                        </p>
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <p className="text-primary text-4xl font-black mb-2">100%</p>
                                <p className="text-sm font-bold uppercase tracking-widest text-white/50">Organic Roots</p>
                            </div>
                            <div>
                                <p className="text-primary text-4xl font-black mb-2">24h</p>
                                <p className="text-sm font-bold uppercase tracking-widest text-white/50">Fresh Prep</p>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="relative">
                            <img src={assets.food_1} alt="Chef Specialty" className="w-full rounded-[3rem] shadow-2xl rotate-2 transition-transform hover:rotate-0 duration-500" />
                            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl animate-bounce hidden md:block">
                                <p className="text-black font-black text-2xl">Chef's Choice</p>
                                <p className="text-sm text-text-muted">Editor's Pick 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ChefSpecials
