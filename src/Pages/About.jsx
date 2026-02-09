import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className="min-h-screen">
      <section className="section-padding bg-background-alt overflow-hidden min-h-[50vh] flex items-center reveal">
        <div className="food-app-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-[1.1]">
              Sharing the <br />
              <span className="text-primary">Joy of Cooking</span> <br />
              Since 2010.
            </h1>
            <p className="text-text-muted text-lg mb-8 leading-relaxed">
              Tomato started with a simple idea: good food should be accessible to everyone,
              anywhere. What began as a small neighborhood kitchen has grown into a community
              of food lovers and expert chefs.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-video lg:aspect-square rounded-[32px] overflow-hidden shadow-2xl">
              <img src={assets.header_img} alt="Our Kitchen" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-8 rounded-3xl hidden md:block">
              <p className="text-4xl font-extrabold text-primary mb-1">15+</p>
              <p className="text-sm font-bold text-secondary uppercase tracking-wider">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white reveal" style={{ animationDelay: '0.2s' }}>
        <div className="food-app-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Quality Ingredients', desc: 'We source only the freshest, locally-grown ingredients for every dish.' },
              { title: 'Expert Chefs', desc: 'Our team of world-class chefs brings passion and expertise to your plate.' },
              { title: 'Fast Delivery', desc: 'Your food is delivered hot and fresh, exactly when you need it.' }
            ].map((feature, i) => (
              <div key={i} className="bg-background-alt p-10 rounded-[24px]">
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-2xl font-bold mb-6">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About