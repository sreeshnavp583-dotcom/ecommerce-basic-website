import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import axios from "axios";

export function DeliveryOptions({ cartItem, deliveryOptions, loadCart }) {
    return (
        <>
            <div className="delivery-options">
                <div className="delivery-options-title">
                    Choose a delivery option:
                </div>
                {deliveryOptions.map((option) => {
                    let priceString = 'FREE Shipping';
                    if (option.priceCents > 0) {
                        priceString = `${formatMoney(option.priceCents)} - Shipping`;
                    }

                    const updateOption = async () => {
                        await axios.put(`/api/cart-items/${cartItem.productId}`, {
                            deliveryOptionId: option.id  // ✅ fixed field name (removed 's')
                        });
                        await loadCart();
                    };

                    return (
                        <div key={option.id} className="delivery-option">
                            <input
                                type="radio"
                                checked={option.id === cartItem.deliveryOptionId}
                                
                                onChange={updateOption}
                                className="delivery-option-input"
                                name={`delivery-option-${cartItem.productId}`}
                            />
                            <div>
                                <div className="delivery-option-date">
                                    {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                </div>
                                <div className="delivery-option-price">
                                    {priceString}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}