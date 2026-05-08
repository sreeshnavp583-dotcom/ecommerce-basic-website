import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
export function DeliveryOptions({cartItem,deliveryOptions}) {
    return (
        <>
            <div className="delivery-options">
                <div className="delivery-options-title">
                    Choose a delivery option:
                </div>
                {deliveryOptions.map((option) => {  // ✅ renamed to option
                    let priceString = 'FREE Shipping';
                    if (option.priceCents > 0) {
                        priceString = `${formatMoney(option.priceCents)} - Shipping`;  // ✅ fixed template literal and typos
                    }
                    return (
                        <div key={option.id} className="delivery-option">
                            <input
                                type="radio"
                                checked={option.id === cartItem.deliveryOptionId}  // ✅ fixed from string to expression
                                onChange={() => { }}  // ✅ added to fix warning
                                className="delivery-option-input"
                                name={`delivery-option-${cartItem.productId}`}  // ✅ fixed to template literal
                            />
                            <div>
                                <div className="delivery-option-date">
                                    {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}  {/* ✅ fixed formate typo */}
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