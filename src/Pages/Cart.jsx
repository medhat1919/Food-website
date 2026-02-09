import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Cart = () => {
    const { food_list, cartItems, removeFromCart, getTotalCartAmount } = useContext(ShopContext)
    const subtotal = getTotalCartAmount()
    const deliveryFee = subtotal > 0 ? 5 : 0 // Increased slightly for realism
    const total = subtotal + deliveryFee

    return (
        <div className="section-padding min-h-[80vh] bg-background">
            <div className="food-app-container pt-10">
                <div className="flex items-center gap-4 mb-16">
                    <div className="h-1 w-12 bg-primary rounded-full"></div>
                    <h1 className="text-5xl font-black text-secondary tracking-tight">Your Gourmet Cart</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="hidden md:grid grid-cols-6 pb-6 border-b border-slate-100 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
                            <p className="col-span-2">Plate</p>
                            <p className="text-center">Price</p>
                            <p className="text-center">Qty</p>
                            <p className="text-center">Subtotal</p>
                            <p className="text-right">Remove</p>
                        </div>

                        {subtotal === 0 ? (
                            <div className="py-24 text-center bg-background-alt rounded-[40px] border-2 border-dashed border-slate-200">
                                <div className="text-6xl mb-6">🛒</div>
                                <p className="text-2xl font-bold text-secondary mb-4">Your cart is feeling light.</p>
                                <p className="text-text-muted mb-10 max-w-sm mx-auto font-medium">Add some delicious dishes from our signature menu to get started.</p>
                                <Link to="/" className="btn-primary py-4 px-10 shadow-xl shadow-primary/20">
                                    Browse Menu
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {food_list.map((food) => {
                                    if (cartItems[food._id] > 0) {
                                        return (
                                            <div key={food._id} className="grid grid-cols-1 md:grid-cols-6 items-center gap-6 p-6 bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                                                <div className="col-span-1 md:col-span-2 flex items-center gap-6">
                                                    <div className="h-24 w-24 rounded-2xl overflow-hidden bg-background-alt shadow-inner">
                                                        <img src={food.image} alt={food.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-secondary text-lg group-hover:text-primary transition-colors">{food.name}</p>
                                                        <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-lg uppercase tracking-wider mt-1">{food.category}</span>
                                                    </div>
                                                </div>
                                                <p className="text-center font-bold text-secondary hidden md:block">${food.price}</p>
                                                <div className="flex justify-center md:block">
                                                    <div className="inline-flex items-center gap-4 bg-slate-50 border border-slate-100 px-6 py-2 rounded-2xl font-black text-secondary">
                                                        {cartItems[food._id]}
                                                    </div>
                                                </div>
                                                <p className="text-center font-black text-primary hidden md:block text-lg">${food.price * cartItems[food._id]}</p>
                                                <div className="flex justify-end">
                                                    <button
                                                        onClick={() => removeFromCart(food._id)}
                                                        className="h-12 w-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 hover:bg-red-500 hover:text-white hover:rotate-12 transition-all duration-300"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    }
                                    return null
                                })}
                            </div>
                        )}
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100 sticky top-32">
                            <h2 className="text-3xl font-black text-secondary mb-10 tracking-tight">Summary</h2>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted font-medium">Subtotal</span>
                                    <span className="font-black text-secondary">${subtotal}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted font-medium">Delivery</span>
                                    <span className="font-black text-green-500">${deliveryFee}</span>
                                </div>
                                <div className="h-[1px] w-full bg-slate-100 my-4"></div>
                                <div className="flex justify-between items-center text-2xl font-black text-secondary">
                                    <span>Total</span>
                                    <span className="text-primary text-3xl tracking-tighter">${total}</span>
                                </div>

                                <button className="btn-primary w-full py-5 justify-center text-lg mt-8 shadow-2xl shadow-primary/30 group">
                                    Proceed to Checkout
                                    <svg className="transition-transform group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                </button>
                            </div>

                            <div className="mt-12 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <p className="text-xs font-black text-secondary uppercase tracking-widest mb-4">Promo Code</p>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="GIMMEFOOD"
                                        className="flex-grow px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-primary focus:outline-none transition-colors text-sm font-bold uppercase placeholder:text-slate-300"
                                    />
                                    <button className="bg-secondary text-white px-5 py-3 rounded-xl font-black text-xs hover:bg-black transition-colors uppercase tracking-widest">
                                        Apply
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart