import { useState, useEffect } from 'react';
import './checkout.css';

import axios from 'axios';

import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const fetchCheckout=async()=>{
              let response =await axios.get
              ('/api/delivery-options?expand=estimatedDeliveryTime')
        
                setDeliveryOptions(response.data);

        response=await axios.get('/api/payment-summary')
            
                setPaymentSummary(response.data);
          
        };
   
       fetchCheckout();
    }, []);

    return (
        <>
           <title>Checkout</title>
<CheckoutHeader cart={cart}/>  {/* ✅ pass cart prop */}

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                  <OrderSummary cart={cart} deliveryOptions={deliveryOptions}/>

                    <PaymentSummary paymentSummary={paymentSummary}/>
                </div>
            </div>
        </>
    );
}