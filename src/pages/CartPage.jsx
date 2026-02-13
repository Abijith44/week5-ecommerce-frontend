import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, deleteItem, clearCart } from '../store/cartSlice';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
    const cart = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const handleCheckout = () => {
        const total = (cart.totalAmount * 1.18).toLocaleString(undefined, {maximumFractionDigits: 2});
        if(window.confirm(`Confirm purchase for ₹${total}?`)) {
            alert("Order Placed Successfully! Thank you for shopping with LuxeMarket.");
            dispatch(clearCart());
        }
    };

    if (cart.items.length === 0) {
        return (
            <div className="page-container empty-cart">
                <ShoppingBag size={64} style={{ opacity: 0.2, marginBottom: '20px' }} />
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="checkout-btn" style={{ display: 'inline-block', width: 'auto', padding: '10px 30px' }}>
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="page-container cart-page">
            <div className="cart-items">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2>Shopping Cart ({cart.totalQuantity})</h2>
                    <button onClick={() => dispatch(clearCart())} style={{ color: '#EF4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                        Clear Cart
                    </button>
                </div>

                {cart.items.map(item => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} />
                        <div className="item-details">
                            <h3>{item.name}</h3>
                            <p>₹{item.price.toLocaleString()}</p>
                        </div>
                        <div className="quantity-controls">
                            <button onClick={() => dispatch(removeFromCart(item.id))}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(addToCart(item))}>+</button>
                        </div>
                        <div className="item-actions">
                            <div className="item-total">₹{item.totalPrice.toLocaleString()}</div>
                            <button 
                                className="remove-btn" 
                                onClick={() => dispatch(deleteItem(item.id))}
                                title="Remove Item"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{cart.totalAmount.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="summary-row">
                    <span>GST (18%)</span>
                    <span>₹{(cart.totalAmount * 0.18).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                </div>
                <div className="summary-row total">
                    <span>Total</span>
                    <span>₹{(cart.totalAmount * 1.18).toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                </div>
                <button onClick={handleCheckout} className="checkout-btn">Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default CartPage;