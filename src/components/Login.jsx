import React, { useState, useEffect } from 'react'
import gsap from 'gsap'
import { assets } from '../assets/assets'

const Login = ({ setLog }) => {
  const [currState, setCurrState] = useState('Login')

  useEffect(() => {
    // Animation for modal entrance
    gsap.fromTo('.login-modal',
      { scale: 0.95, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'power4.out' }
    )

    // Animation for panels
    gsap.fromTo('.login-panel',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
    )
  }, [])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Overlay with deep blur */}
      <div
        className="absolute inset-0 bg-secondary/80 backdrop-blur-xl transition-opacity"
        onClick={() => setLog(false)}
      ></div>

      {/* Modal Container - Using gap for separation */}
      <div className="login-modal relative w-full max-w-[1100px] z-10 flex flex-col lg:flex-row gap-6">

        {/* Left Side: Visual Experience (Hidden on small screens) */}
        <div className="login-panel login-visual relative hidden lg:flex lg:w-[45%] bg-secondary items-center justify-center p-16 overflow-hidden rounded-[48px] shadow-xl">
          <img
            src={assets.header_img}
            alt="Food Background"
            className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/90"></div>

          <div className="relative z-10 text-white space-y-8">
            <div className="h-16 w-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
              <img src={assets.logo} alt="Logo" className="h-10 w-auto invert brightness-0" />
            </div>
            <div>
              <h2 className="text-5xl font-black leading-tight mb-4">
                Savor the <br />
                <span className="text-primary">Best Flavors</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed max-w-[340px]">
                Join thousands of foodies enjoying fresh, chef-crafted meals delivered straight to their doorstep.
              </p>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 w-10 border-2 border-secondary rounded-full bg-gray-300 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-sm self-center text-white/50">
                <span className="text-white font-bold">10k+</span> members already joined
              </p>
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        {/* Right Side: Elegant Form */}
        <div className="login-panel w-full lg:w-[55%] p-10 sm:p-16 flex flex-col justify-center relative bg-white rounded-[48px] shadow-xl">
          <button
            onClick={() => setLog(false)}
            className="absolute top-8 right-8 h-12 w-12 flex items-center justify-center rounded-full hover:bg-background-alt transition-all group z-20"
          >
            <img src={assets.cross_icon} alt="Close" className="h-4 w-4 opacity-30 group-hover:opacity-100 transition-opacity" />
          </button>

          <div className="max-w-[400px] mx-auto w-full">
            <div className="mb-12">
              <h3 className="text-3xl font-extrabold text-secondary mb-3 tracking-tight">
                {currState === 'Login' ? 'Welcome Back!' : 'Get Started'}
              </h3>
              <p className="text-text-muted font-medium">
                {currState === 'Login' ? 'Sign in to access your account' : 'Setup your account in seconds'}
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-5">
                {currState === 'Sign Up' && (
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-secondary/40 uppercase tracking-[0.2em] ml-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-7 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all text-secondary font-medium"
                      required
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-secondary/40 uppercase tracking-[0.2em] ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@email.com"
                    className="w-full px-7 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all text-secondary font-medium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-secondary/40 uppercase tracking-[0.2em] ml-1">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-7 py-4 rounded-2xl bg-background-alt border border-transparent focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all text-secondary font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="terms" className="accent-primary h-4 w-4" required />
                  <label htmlFor="terms" className="text-xs text-text-muted font-medium select-none cursor-pointer">Agree to terms</label>
                </div>
                {currState === 'Login' && (
                  <button className="text-xs font-bold text-primary hover:underline">Forgot password?</button>
                )}
              </div>

              <button type="submit" className="btn-primary w-full py-5 rounded-2xl justify-center text-lg font-black shadow-2xl shadow-primary/30 hover:shadow-primary/50 mt-4">
                {currState === 'Sign Up' ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-gray-100/60 text-center">
              <p className="text-text-muted font-medium text-sm">
                {currState === 'Login' ? "Don't have an account?" : "Already member?"}
                <button
                  onClick={() => setCurrState(currState === 'Login' ? 'Sign Up' : 'Login')}
                  className="text-primary font-black hover:text-primary-hover ml-2 transition-colors"
                >
                  {currState === 'Login' ? 'Join Now' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
