import axios from 'axios';
import { formatMoney } from '../../utils/money';
import { useState, useEffect, Fragment } from 'react';
import { Header } from '../../components/Header';
import './orders.css';
import dayjs from 'dayjs';

export function OrdersPage({ cart ,loadCart}) {
    const [orders, setOrders] = useState([]);
   const [addedProductIds,setAddedProductIds]=useState([]);

    useEffect(() => {
        axios.get('/api/orders?expand=products')
            .then((response) => {
                setOrders(response.data);
            });
    }, []);
     const buyAgain = async (productId) => {  // ✅ added missing function
        await axios.post('/api/cart-items', {
            productId,
            quantity: 1
        });
        await loadCart();
        setAddedProductIds([...addedProductIds, productId]);
        setTimeout(() => {
            setAddedProductIds((prev) => prev.filter((id) => id !== productId));
        }, 2000);
    };

    return (
        <>
            <title>Orders</title>
            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {orders.map((order) => {
                        return (
                            <Fragment key={order.id}>
                                <div className="order-container">
                                    <div className="order-header">
                                        <div className="order-header-left-section">
                                            <div className="order-date">
                                                <div className="order-header-label">Order Placed:</div>
                                                <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div>
                                            </div>
                                            <div className="order-total">
                                                <div className="order-header-label">Total:</div>
                                                <div>{formatMoney(order.totalCostCents)}</div>
                                            </div>
                                        </div>

                                        <div className="order-header-right-section">
                                            <div className="order-header-label">Order ID:</div>
                                            <div>{order.id}</div>
                                        </div>
                                    </div>

                                    <div className="order-details-grid">
                                        {order.products.map((orderProduct) => {
                                            return (
                                                <Fragment key={orderProduct.product.id}>
                                                    <div className="product-image-container">
                                                        <img src={orderProduct.product.image} />
                                                    </div>

                                                    <div className="product-details">
                                                        <div className="product-name">
                                                            {orderProduct.product.name}
                                                        </div>
                                                        <div className="product-delivery-date">
                                                            Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
                                                        </div>
                                                        <div className="product-quantity">
                                                            Quantity: {orderProduct.quantity}
                                                        </div>
                                                         {addedProductIds.includes(orderProduct.product.id) && (
                                                            <div className="added-to-cart-popup">
                                                                ✓ Added to Cart!
                                                            </div>
                                                        )}

                                                        <button className="buy-again-button button-primary">
                                                            <img className="buy-again-icon" src="images/icons/buy-again.png" />
                                                            <span className="buy-again-message"
                                                                onClick={() => buyAgain(orderProduct.product.id)} >Add to Cart</span>
                                                        </button>
                                                    </div>

                                                    <div className="product-actions">
                                                        <a href="/tracking">
                                                            <button className="track-package-button button-secondary">
                                                                Track package
                                                            </button>
                                                        </a>
                                                    </div>
                                                </Fragment>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Fragment>  
                        );
                    })}
                </div>
            </div>
        </>  
    );
}