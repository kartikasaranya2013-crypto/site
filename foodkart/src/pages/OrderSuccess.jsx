import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import './OrderSuccess.css';

const OrderSuccess = () => {
    const { clearCart, cartItems, cartTotal } = useCart();

    // Create a snapshot of items before clearing
    const orderSummary = [...cartItems];
    const total = cartTotal;

    useEffect(() => {
        const timer = setTimeout(() => {
            clearCart();
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="container success-page fade-in">
            <div className="success-content">
                <div className="checkmark-anim">
                    <CheckCircle size={100} color="#2ecc71" className="scale-up" />
                </div>
                <h1>Order Placed Successfully!</h1>
                <p>Your delicious food is being prepared and will be delivered shortly.</p>

                <div className="order-summary-card">
                    <div className="summary-header">
                        <Package size={20} />
                        <h3>Order Details</h3>
                    </div>
                    <div className="summary-items">
                        {orderSummary.map(item => (
                            <div key={item.id} className="summary-item">
                                <span>{item.name} x {item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-footer">
                        <span>Total Paid</span>
                        <span>₹{total + Math.round(total * 0.05) + (total > 500 ? 0 : 40)}</span>
                    </div>
                </div>

                <Link to="/" className="btn btn-primary back-home-btn">
                    Back to Home <ArrowRight size={18} />
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccess;
