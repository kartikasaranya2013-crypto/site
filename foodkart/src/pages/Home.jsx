import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import RestaurantCard from '../components/RestaurantCard';
import { db } from '../firebase';
import { collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { restaurants as localRestaurants } from '../data/restaurants';
import { Tag, Search, Filter } from 'lucide-react';
import './Home.css';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [restaurants, setRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [activeFilter, setActiveFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Burgers', 'Pizza', 'Sushi', 'Italian', 'Indian', 'Mexican', 'Coffee'];

    // Seed data if DB is empty (helper for development)
    const seedData = async () => {
        try {
            for (const res of localRestaurants) {
                await setDoc(doc(db, 'restaurants', res.id.toString()), res);
            }
            console.log('Database seeded!');
            fetchRestaurants();
        } catch (error) {
            console.error('Error seeding data:', error);
        }
    };

    const fetchRestaurants = async () => {
        setLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db, 'restaurants'));
            const resData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            if (resData.length === 0) {
                // If empty, seed from local data
                await seedData();
            } else {
                setRestaurants(resData);
                setFilteredRestaurants(resData);
            }
        } catch (error) {
            console.error("Error fetching restaurants: ", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    useEffect(() => {
        let result = restaurants;

        if (searchTerm) {
            result = result.filter(r =>
                r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (activeFilter !== 'All') {
            result = result.filter(r => r.cuisine.includes(activeFilter));
        }

        setFilteredRestaurants(result);
    }, [searchTerm, activeFilter, restaurants]);

    if (loading) {
        return <div className="container" style={{ padding: '100px', textAlign: 'center' }}><h2>Loading Restaurants...</h2></div>;
    }

    return (
        <div className="home-page">
            <Hero onSearch={setSearchTerm} />

            <div className="container offers-section">
                <div className="section-header">
                    <Tag className="icon" />
                    <h2>Special Offers For You</h2>
                </div>
                <div className="offers-grid">
                    {restaurants.filter(r => r.offer).slice(0, 3).map(r => (
                        <div key={`offer-${r.id}`} className="offer-card">
                            <div className="offer-content">
                                <span className="offer-tag">OFFER</span>
                                <h3>{r.offer}</h3>
                                <p>at {r.name}</p>
                            </div>
                            <img src={r.image} alt={r.name} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="container restaurant-section">
                <div className="filter-bar">
                    <div className="categories">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                                onClick={() => setActiveFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <h2 className="section-title">
                    {searchTerm ? `Search Results for "${searchTerm}"` : 'Popular Restaurants'}
                </h2>

                {filteredRestaurants.length > 0 ? (
                    <div className="restaurant-grid">
                        {filteredRestaurants.map(restaurant => (
                            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <h3>No restaurants found</h3>
                        <p>Try searching for something else!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
