import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Health Desk Clinic:<br />
              <span className="hero-subtitle">All Natural Supplements</span>
            </h1>
            <p className="hero-description">
              Health Care Desk is the premier choice for those seeking 
              wellness through wholesome, superfood-enriched formulas that 
              actually work. Our all-natural, organic health supplements are 
              designed to give your body what it needs to thrive and optimize 
              your health care best.
            </p>
            <button className="btn-primary">Shop Now</button>
          </div>
          <div className="hero-image">
            <div className="doctor-placeholder">
              <svg width="200" height="280" viewBox="0 0 200 280" fill="none">
                <rect width="200" height="280" fill="#e0f2fe" rx="20"/>
                <circle cx="100" cy="80" r="40" fill="#bae6fd"/>
                <rect x="60" y="130" width="80" height="120" rx="10" fill="#93c5fd"/>
                <text x="100" y="210" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="600">Doctor</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
