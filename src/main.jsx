import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import { ShopContextProvider } from './Context/ShopContext'

createRoot(document.getElementById('root')).render( // Kept createRoot as it's imported
  <BrowserRouter basename="/Food-website/">
    <ScrollToTop />
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
  </BrowserRouter>,
)