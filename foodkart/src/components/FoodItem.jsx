import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import './FoodItem.css';

const FoodItem = ({ item }) => {
    const { addToCart, cartItems, updateQuantity } = useCart();
    const { addToast } = useToast();
    const cartItem = cartItems.find(i => i.id === item.id);

    const handleAddToCart = () => {
        addToCart(item);
        addToast(`${item.name} added to cart`, 'success');
    };

    return (
        <div className="food-item fade-in">
            <div className="food-image">
                <img src={item.image} alt={item.name} />
            </div>
            <div className="food-details">
                <div className="food-header">
                    <h3>{item.name}</h3>
                    <span className="price">₹{item.price}</span>
                </div>
                <div className="food-actions">
                    {cartItem ? (
                        <div className="quantity-control">
                            <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                            <span>{cartItem.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                        </div>
                    ) : (
                        <button className="btn btn-primary btn-sm" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FoodItem;
