import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, UtensilsCrossed, ClipboardList } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './Navbar.css';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            addToast('Logged out successfully', 'info');
            navigate('/');
        } catch (error) {
            addToast('Failed to logout', 'error');
        }
    };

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
                            <Link to="/orders" className="nav-icon-link" title="Your Orders">
                                <ClipboardList size={22} />
                            </Link>
                            <Link to="/cart" className="cart-link" title="Shopping Cart">
                                <ShoppingCart size={22} />
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </Link>
                            <button onClick={handleLogout} className="logout-btn" title="Logout">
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
