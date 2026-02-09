import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
    return (
        <div className="min-h-screen">
            <section className="section-padding bg-background-alt min-h-[40vh] flex items-center reveal">
                <div className="food-app-container text-center">
                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                        Get in Touch
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8">
                        We'd Love to <span className="text-primary">Hear From You.</span>
                    </h1>
                    <p className="text-text-muted text-lg max-w-[600px] mx-auto">
                        Have a question about our menu, delivery, or anything else? Our team is
                        here to help you 24/7.
                    </p>
                </div>
            </section>

            <section className="section-padding bg-white reveal" style={{ animationDelay: '0.2s' }}>
                <div className="food-app-container grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-1 space-y-12">
                        <div>
                            <h3 className="text-xl font-bold mb-4">Visit Us</h3>
                            <p className="text-text-muted">123 Foodie Street, Culinary District<br />New York, NY 10001</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
                            <p className="text-text-muted">Phone: +1 (234) 567-890<br />Email: hello@tomatoapp.com</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                            <div className="flex gap-4 mt-4">
                                {['facebook', 'twitter', 'linkedin'].map(s => (
                                    <div key={s} className="h-10 w-10 bg-background-alt rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                                        <img src={assets[`${s}_icon`]} alt={s} className="h-5" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="glass p-8 md:p-12 rounded-[32px] border border-gray-100 shadow-xl">
                            <form className="space-y-8" onSubmit={e => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold ml-1">Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary focus:outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold ml-1">Email</label>
                                        <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary focus:outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold ml-1">Message</label>
                                    <textarea rows="5" placeholder="Your message here..." className="w-full px-6 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary focus:outline-none transition-colors resize-none"></textarea>
                                </div>
                                <button className="btn-primary w-full py-5 justify-center text-lg">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
