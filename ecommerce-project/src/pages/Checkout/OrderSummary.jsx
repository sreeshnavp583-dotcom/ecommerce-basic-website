
import { DeliveryOptions } from "./DeliveryOptions";
import { DeliveryDate } from "./DeliveryDate";
import { CartItemDetails } from "./CartItemDetails";

export function OrderSummary({cart,deliveryOptions,loadCart}){
    return(
        <>
  <div className="order-summary">
                        {deliveryOptions.length > 0 && cart.map((cartItem) => {
                            const selectedDeliveryOption = deliveryOptions.find((option) => {
                                return option.id === cartItem.deliveryOptionId;  // ✅ fixed variable name and typo
                            });

                            return (
                                <div key={cartItem.productId} className="cart-item-container">
                                 <DeliveryDate selectedDeliveryOption={selectedDeliveryOption} /> 

                                    <div className="cart-item-details-grid">
                                        <img className="product-image"
                                            src={cartItem.product.image} />

                                        <CartItemDetails cartItem={cartItem} loadCart={loadCart}/>

                                       <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart}/>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    </>
    );
}