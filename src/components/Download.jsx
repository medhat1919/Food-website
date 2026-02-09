import React from 'react'
import { assets } from '../assets/assets'

const Download = () => {
  return (
    <section id="mobile" className="section-padding">
      <div className="food-app-container">
        <div className="bg-secondary rounded-[32px] overflow-hidden relative p-8 md:p-16 text-center">
          {/* Decorative backgrounds */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 max-w-[700px] mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              For Better Experience <br /> Download Our App
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Get exclusive deals, track your order in real-time, and enjoy a faster checkout
              experience with the Tomato mobile app. Available on iOS and Android.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="transition-transform hover:scale-105 active:scale-95">
                <img src={assets.app_store} alt="App Store" className="h-14" />
              </a>
              <a href="#" className="transition-transform hover:scale-105 active:scale-95">
                <img src={assets.play_store} alt="Play Store" className="h-14" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Download