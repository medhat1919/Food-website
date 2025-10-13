 import React from 'react'
import Hero from '../../Components/Hero'
import Exploremenu from '../../Components/Exploremenu'
import Topdishes from '../../Components/Topdishes'
import { useState } from 'react'
import Download from '../../Components/Download'
  
 const Home = () => {
   const [category, setCategory] = useState('All')
   return (
     <div> 
      <Hero/>
      <Exploremenu category={category} setCategory={setCategory}/>
      <Topdishes category={category}/>
      <Download/>
      </div>
   )
 }
 
 export default Home