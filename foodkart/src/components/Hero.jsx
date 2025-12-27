import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './Hero.css';

const Hero = ({ onSearch }) => {
    const [input, setInput] = useState('');

    const handleSearch = (e) => {
        const value = e.target.value;
        setInput(value);
        onSearch(value);
    };

    return (
        <section className="hero">
            <div className="container hero-content fade-in">
                <h1>Order Food From Your Favorite Restaurants</h1>
                <p>Delicious meals delivered straight to your doorstep.</p>
                <div className="search-bar">
                    <Search className="search-icon" size={20} color="#747d8c" />
                    <input
                        type="text"
                        placeholder="Search for food or restaurants..."
                        value={input}
                        onChange={handleSearch}
                    />
                    <button className="btn btn-primary" onClick={() => onSearch(input)}>Search</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
