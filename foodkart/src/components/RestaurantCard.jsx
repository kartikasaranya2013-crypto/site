import React from 'react';
import { Star, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
    return (
        <div className="restaurant-card fade-in">
            <div className="card-image">
                <img src={restaurant.image} alt={restaurant.name} />
                {restaurant.offer && (
                    <div className="card-offer">
                        <Tag size={14} />
                        <span>{restaurant.offer}</span>
                    </div>
                )}
            </div>
            <div className="card-info">
                <div className="card-header">
                    <h3>{restaurant.name}</h3>
                    <div className="rating">
                        <Star color="#ff9f43" fill="#ff9f43" size={14} />
                        <span>{restaurant.rating}</span>
                    </div>
                </div>
                <p className="cuisine">{restaurant.cuisine}</p>
                <div className="card-footer">
                    <div className="time">
                        <Clock size={16} />
                        <span>{restaurant.deliveryTime}</span>
                    </div>
                    <Link to={`/restaurant/${restaurant.id}`} className="view-menu-link">View Menu</Link>
                </div>
            </div>
        </div>
    );
};

export default RestaurantCard;
