import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Navbar from '../Components/Navbar'
import { useState } from 'react'
import Login from '../Components/Login'
import Cartitem from './Pages/Cartitem'
import  ShopContextProvider  from './Context/ShopContext'
import Footer from '../Components/Footer'
 
const App = () => {

  const [log, setLog] = useState(false)
  return (
    <>
    <ShopContextProvider>
    {log?<Login log={log} setLog={setLog}/>:<></>}
 <div className=' w-[100%] px-[100px] '>
        <Navbar log={log} setLog={setLog}/>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/cart' element={<Cartitem/>}/>
         </Routes>
         <Footer/>
    
    </div>
    </ShopContextProvider>
    </>
  )
}

export default App
