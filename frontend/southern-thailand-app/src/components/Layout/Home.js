import React from 'react';
import ListAttraction from "../Attraction/ListAttraction";
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <i className="fas fa-umbrella-beach"></i> 
            Welcome to Amazing Southern Thailand
          </h1>
          <p className="hero-subtitle">
            Discover the most beautiful attractions, pristine beaches, 
            ancient temples, and stunning islands in Southern Thailand
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <i className="fas fa-map-marked-alt"></i>
              <span>Explore Attractions</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-star"></i>
              <span>Top Rated Places</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-camera"></i>
              <span>Beautiful Destinations</span>
            </div>
          </div>
        </div>
      </div>
      <ListAttraction />
    </div>
  );
}

export default Home;