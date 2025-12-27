import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { Package, Calendar, ChevronRight, MapPin } from 'lucide-react';
import './OrderHistory.css';

const OrderHistory = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const q = query(
                    collection(db, 'orders'),
                    where('userId', '==', user.uid),
                    orderBy('createdAt', 'desc')
                );
                const querySnapshot = await getDocs(q);
                const ordersData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setOrders(ordersData);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user]);

    if (loading) return <div className="container loading-placeholder"><h2>Fetching your orders...</h2></div>;

    return (
        <div className="container order-history-page fade-in">
            <div className="page-header">
                <h1>Your Orders</h1>
                <p>Manage and track your recent deliveries</p>
            </div>

            {orders.length > 0 ? (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-card-header">
                                <div className="order-main-info">
                                    <div className="icon-box"><Package size={24} /></div>
                                    <div>
                                        <h3>Order #{order.id.slice(-6).toUpperCase()}</h3>
                                        <p className="order-date">
                                            <Calendar size={14} />
                                            {new Date(order.createdAt).toLocaleDateString('en-GB', {
                                                day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="order-status-badge success">Delivered</div>
                            </div>

                            <div className="order-items-preview">
                                {order.items.map((item, idx) => (
                                    <span key={idx} className="item-token">
                                        {item.name} x {item.quantity}
                                    </span>
                                ))}
                            </div>

                            <div className="order-card-footer">
                                <div className="order-total">
                                    <span>Grand Total</span>
                                    <strong>₹{order.total}</strong>
                                </div>
                                <button className="btn btn-outline btn-sm">Reorder</button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-orders">
                    <Package size={60} color="#ccc" />
                    <h2>No orders yet</h2>
                    <p>Hungry? Place your first order and it will appear here!</p>
                    <a href="/" className="btn btn-primary">Order Now</a>
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
