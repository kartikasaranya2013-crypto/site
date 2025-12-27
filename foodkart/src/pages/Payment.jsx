import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { AlertCircle, CreditCard, ShieldCheck } from 'lucide-react';
import './Payment.css';

const Payment = () => {
    const { cartTotal, cartItems, clearCart } = useCart();
    const { user } = useAuth();
    const [enteredAmount, setEnteredAmount] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const tax = Math.round(cartTotal * 0.05);
    const deliveryFee = cartTotal > 500 ? 0 : 40;
    const grandTotal = cartTotal + tax + deliveryFee;

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');

        if (parseFloat(enteredAmount) !== grandTotal) {
            setError(`Please enter the exact total amount: ₹${grandTotal}`);
            return;
        }

        setLoading(true);
        try {
            // Save order to Firestore
            const orderData = {
                userId: user.uid,
                userName: user.name,
                items: cartItems,
                total: grandTotal,
                paymentStatus: 'Success',
                createdAt: new Date().toISOString()
            };

            await addDoc(collection(db, 'orders'), orderData);
            navigate('/order-success');
        } catch (err) {
            console.error("Order failed:", err);
            setError("Failed to process order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container payment-page fade-in">
            <div className="payment-card">
                <div className="payment-header">
                    <ShieldCheck color="#2ecc71" size={32} />
                    <h2>Secure Checkout</h2>
                </div>

                <div className="total-to-pay">
                    <p>Total Amount Payable</p>
                    <h1>₹{grandTotal}</h1>
                </div>

                {error && (
                    <div className="error-box">
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handlePayment}>
                    <div className="form-group">
                        <label>Confirm Payment Amount</label>
                        <div className="input-with-icon">
                            <span className="currency">₹</span>
                            <input
                                type="number"
                                value={enteredAmount}
                                onChange={(e) => setEnteredAmount(e.target.value)}
                                placeholder="Enter exact total"
                                required
                            />
                        </div>
                        <p className="input-hint">Type the grand total to simulate payment</p>
                    </div>

                    <div className="dummy-card-info">
                        <div className="card-top">
                            <CreditCard size={20} />
                            <span>Dummy Card Payment</span>
                        </div>
                        <p>Verification is required for this transaction.</p>
                    </div>

                    <button type="submit" className="btn btn-primary pay-btn" disabled={loading}>
                        {loading ? 'Processing...' : `Pay ₹${grandTotal}`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;
