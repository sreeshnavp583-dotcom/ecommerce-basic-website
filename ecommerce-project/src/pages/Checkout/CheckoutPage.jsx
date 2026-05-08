import { useState, useEffect } from 'react';
import './checkout.css';
import axios from 'axios';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const fetchDeliveryOptions = async () => {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');  // ✅ fixed
            setDeliveryOptions(response.data);
        };
        fetchDeliveryOptions();
    },[]);
    useEffect(()=>{
      const FetchPaymentSummery=async()=>{
           const response = await axios.get('/api/payment-summary');  // ✅ fixed
            setPaymentSummary(response.data);

      };

    

        FetchPaymentSummery();
    }, [cart]);

    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader cart={cart} />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary
                        cart={cart}
                        deliveryOptions={deliveryOptions}
                        loadCart={loadCart}
                    />
                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
                </div>
            </div>
        </>
    );
}