import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <footer id="contact" className="bg-[#1a1a1a] text-white pt-20 pb-10">
            <div className="food-app-container pt-10 px-4 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <img src={assets.logo} alt="Logo" className="h-10" />
                        </Link>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Experience the best flavors from around the world, delivered fresh to your doorstep. Quality ingredients, expert chefs, and fast delivery.
                        </p>
                        <div className="flex gap-4">
                            {['facebook', 'twitter', 'linkedin'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary transition-colors"
                                >
                                    <img src={assets[`${social}_icon`]} alt={social} className="h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'Menu', 'Mobile App', 'About Us'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Company</h4>
                        <ul className="space-y-4">
                            {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Refund Policy'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-center gap-3">
                                <span>+1 (234) 567-890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>contact@foodapp.com</span>
                            </li>
                            <li className="mt-6">
                                <p className="mb-4">Subscribe to our newsletter</p>
                                <div className="flex gap-2">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary"
                                    />
                                    <button className="btn-primary py-2 px-4 text-xs">Join</button>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© 2026 FOOD. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer