import React, { createContext, useState, useContext, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useAuth();

    // Load cart from Firestore when user logs in
    useEffect(() => {
        const fetchCart = async () => {
            if (user) {
                const cartDoc = await getDoc(doc(db, 'carts', user.uid));
                if (cartDoc.exists()) {
                    setCartItems(cartDoc.data().items || []);
                } else {
                    setCartItems([]);
                    await setDoc(doc(db, 'carts', user.uid), { items: [] });
                }
            } else {
                // Handle anonymous cart logic if needed, or clear for logout
                const storedCart = localStorage.getItem('foodkart_cart');
                if (storedCart) {
                    setCartItems(JSON.parse(storedCart));
                } else {
                    setCartItems([]);
                }
            }
        };

        fetchCart();
    }, [user]);

    // Sync cart to Firestore or LocalStorage
    useEffect(() => {
        const syncCart = async () => {
            if (user) {
                await setDoc(doc(db, 'carts', user.uid), { items: cartItems });
            } else {
                localStorage.setItem('foodkart_cart', JSON.stringify(cartItems));
            }
        };

        syncCart();
    }, [cartItems, user]);

    const addToCart = (item) => {
        setCartItems(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(i => i.id !== id));
    };

    const updateQuantity = (id, amount) => {
        setCartItems(prev => prev.map(i => {
            if (i.id === id) {
                const newQty = i.quantity + amount;
                return newQty > 0 ? { ...i, quantity: newQty } : i;
            }
            return i;
        }));
    };

    const clearCart = async () => {
        setCartItems([]);
        if (user) {
            await setDoc(doc(db, 'carts', user.uid), { items: [] });
        } else {
            localStorage.removeItem('foodkart_cart');
        }
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
