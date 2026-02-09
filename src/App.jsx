import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import ChefSpecials from './Pages/ChefSpecials'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Cart from './Pages/Cart'
import ShopContextProvider from './Context/ShopContext'
import Footer from './components/Footer'
import Contact from './Pages/Contact'

const App = () => {
  const [log, setLog] = useState(false)

  return (
    <ShopContextProvider>
      <div className="min-h-screen flex flex-col bg-background">
        {log && <Login setLog={setLog} />}
        <Navbar setLog={setLog} />
        <main className="flex-grow pt-24 space-y-20 md:space-y-32">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/specials" element={<ChefSpecials />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ShopContextProvider>
  )
}

export default App
