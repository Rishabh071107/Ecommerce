import React from "react";
import "../Css/cart.css";
import { useCartStore } from "./cartStore";


const Cart = () => {
  const cart = useCartStore((state) => state.cart || []);
  const { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCartStore.getState();

  const deliveryFee = 70;

  
  const subtotal = cart.reduce((sum, item) => sum + parseInt(item.price.replace(/[₹,]/g, "")) * item.quantity, 0);

  const total = subtotal + deliveryFee;

  return (
    <div>
      <div className="cart-page">
        <div className="cart-items-section">
          <h2>Your Items</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="cart-price">{item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-summary-section">
          <h2>Bill Summary</h2>
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="summary-total">
              <strong>Total:</strong>
              <strong>₹{total.toLocaleString()}</strong>
            </div>
          </div>

          <div className="summary-buttons">
            <button className="checkout-btn">Proceed to Checkout</button>
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

