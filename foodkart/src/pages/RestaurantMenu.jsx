import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import FoodItem from '../components/FoodItem';
import { Star, Clock, MapPin, Tag, ChevronLeft, Search } from 'lucide-react';
import './RestaurantMenu.css';

const RestaurantMenu = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const [menuSearch, setMenuSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRestaurant = async () => {
            setLoading(true);
            try {
                const docRef = doc(db, 'restaurants', id);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setRestaurant({ id: docSnap.id, ...docSnap.data() });
                }
            } catch (error) {
                console.error("Error fetching restaurant: ", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurant();
    }, [id]);

    if (loading) return <div className="container" style={{ padding: '100px', textAlign: 'center' }}><h2>Loading Menu...</h2></div>;
    if (!restaurant) return <div className="container" style={{ padding: '100px', textAlign: 'center' }}><h2>Restaurant not found</h2></div>;

    const categories = ['All', ...new Set(restaurant.menu.map(item => item.category))];

    let filteredMenu = activeCategory === 'All'
        ? restaurant.menu
        : restaurant.menu.filter(item => item.category === activeCategory);

    if (menuSearch) {
        filteredMenu = filteredMenu.filter(item =>
            item.name.toLowerCase().includes(menuSearch.toLowerCase())
        );
    }

    return (
        <div className="menu-page fade-in">
            <div className="menu-nav container">
                <Link to="/" className="back-link"><ChevronLeft size={20} /> Back to Restaurants</Link>
            </div>

            <div className="menu-hero">
                <div className="container hero-layout">
                    <div className="hero-img">
                        <img src={restaurant.image} alt={restaurant.name} />
                    </div>
                    <div className="restaurant-details">
                        <div className="badge-row">
                            <span className="premium-badge">Top Rated</span>
                            {restaurant.offer && (
                                <span className="offer-badge"><Tag size={12} /> {restaurant.offer}</span>
                            )}
                        </div>
                        <h1>{restaurant.name}</h1>
                        <p className="cuisine">{restaurant.cuisine}</p>
                        <div className="meta">
                            <div className="meta-item"><Star size={18} fill="#ff9f43" color="#ff9f43" /> {restaurant.rating}</div>
                            <div className="meta-item"><Clock size={18} /> {restaurant.deliveryTime}</div>
                            <div className="meta-item"><MapPin size={18} /> 2.5 km away</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container menu-content">
                <div className="menu-controls">
                    <div className="menu-tabs">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="menu-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search in menu..."
                            value={menuSearch}
                            onChange={(e) => setMenuSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="menu-list">
                    <h2 className="cat-title">
                        {menuSearch ? `Results for "${menuSearch}"` : `${activeCategory} Items`} ({filteredMenu.length})
                    </h2>
                    <div className="items-container">
                        {filteredMenu.length > 0 ? (
                            filteredMenu.map(item => (
                                <FoodItem key={item.id} item={item} />
                            ))
                        ) : (
                            <div className="no-items">No items match your search.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantMenu;
