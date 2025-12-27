import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import './Cart.css';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate();

    const tax = Math.round(cartTotal * 0.05);
    const deliveryFee = cartTotal > 500 ? 0 : 40;
    const grandTotal = cartTotal + tax + deliveryFee;

    if (cartItems.length === 0) {
        return (
            <div className="container empty-cart fade-in">
                <ShoppingBag size={80} color="#ccc" />
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn btn-primary">Browse Restaurants</Link>
            </div>
        );
    }

    return (
        <div className="container cart-page fade-in">
            <h1>Your Shopping Cart</h1>
            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-info">
                                <h3>{item.name}</h3>
                                <p className="item-price">₹{item.price}</p>
                            </div>
                            <div className="qty-controls">
                                <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                            </div>
                            <p className="item-subtotal">₹{item.price * item.quantity}</p>
                            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Item Total</span>
                        <span>₹{cartTotal}</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (5%)</span>
                        <span>₹{tax}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery Fee</span>
                        <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                    </div>
                    <hr />
                    <div className="summary-row grand-total">
                        <span>Grand Total</span>
                        <span>₹{grandTotal}</span>
                    </div>
                    <button className="btn btn-primary checkout-btn" onClick={() => navigate('/payment')}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
