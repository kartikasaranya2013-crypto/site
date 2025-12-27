import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <UtensilsCrossed size={28} />
                    <span>FoodKart</span>
                </Link>

                <div className="nav-links">
                    {user ? (
                        <>
                            <span className="user-name">Hi, {user.name}</span>
                            <Link to="/cart" className="cart-link">
                                <ShoppingCart size={24} />
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </Link>
                            <button onClick={() => { logout(); navigate('/'); }} className="logout-btn">
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <div className="auth-links">
                            <Link to="/login" className="btn btn-outline">Login</Link>
                            <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
