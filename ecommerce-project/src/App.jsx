import axios from 'axios'
import { HomePage } from './pages/home/HomePage'
import { useState, useEffect } from 'react'  // ✅ keep this one
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/Checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { Tracking } from './pages/Tracking'
import './App.css'
// ❌ delete this line --> import { useEffect } from 'react'

function App() {
    const [cart, setCart] = useState([]);

         const loadCart= async()=>{
            const response= await  axios.get('/api/cart-items?expand=product')
      setCart(response.data);
        
        }
    useEffect(() => {
   
      
        loadCart();
          
    }, []);

    return (
        <Routes>
            <Route index element={<HomePage cart={cart} setCart={setCart} loadCart={loadCart}/>} />
            <Route path='/checkout' element={<CheckoutPage cart={cart} loadCart={loadCart}/>} />
            <Route path='/orders' element={<OrdersPage cart={cart} loadCart={loadCart}/>} />
            <Route path='/tracking' element={<Tracking />} />
        </Routes>
    );
}

export default App;