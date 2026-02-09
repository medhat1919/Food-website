import React, { useState } from 'react'
import Hero from '../components/Hero'
import Exploremenu from '../components/Exploremenu'
import Topdishes from '../components/Topdishes'
import Download from '../components/Download'

const Home = () => {
  const [category, setCategory] = useState('All')

  return (
    <div className="min-h-screen">
      <Hero />
      <div className="reveal" style={{ animationDelay: '0.2s' }}>
        <Exploremenu category={category} setCategory={setCategory} />
      </div>
      <div className="reveal" style={{ animationDelay: '0.4s' }}>
        <Topdishes category={category} />
      </div>
      <div className="reveal" style={{ animationDelay: '0.6s' }}>
        <Download />
      </div>
    </div>
  )
}

export default Home