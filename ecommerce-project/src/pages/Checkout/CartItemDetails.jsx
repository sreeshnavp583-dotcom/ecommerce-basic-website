import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ cartItem, loadCart }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newQuantity, setNewQuantity] = useState(cartItem.quantity);

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    };

    const updateCartItem = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity: newQuantity
        });
        await loadCart();
        setIsEditing(false);
    };

    return (
        <>
            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    {isEditing ? (
                        <>
                            <select
                                value={newQuantity}
                                onChange={(e) => setNewQuantity(Number(e.target.value))}
                                className="quantity-input"
                            >
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>
                            <span
                                className="save-quantity-link link-primary"
                                onClick={updateCartItem}
                            >
                                Save
                            </span>
                            <span
                                className="cancel-quantity-link link-primary"
                                onClick={() => setIsEditing(false)}
                            >
                                Cancel
                            </span>
                        </>
                    ) : (
                        <>
                            <span>
                                Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                            </span>
                            <span
                                className="update-quantity-link link-primary"
                                onClick={() => setIsEditing(true)}  // ✅ fixed undefined UpdateCartItem
                            >
                                Update
                            </span>
                            <span
                                className="delete-quantity-link link-primary"
                                onClick={deleteCartItem}
                            >
                                Delete
                            </span>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}