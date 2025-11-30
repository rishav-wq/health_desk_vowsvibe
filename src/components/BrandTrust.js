import React from 'react';
import './BrandTrust.css';

function BrandTrust() {
  const trustBadges = [
    { id: 1, icon: '🍃', label: 'All Natural' },
    { id: 2, icon: '🌿', label: 'Cruelty-Free' },
    { id: 3, icon: '💰', label: 'Money-back\nGuarantee' },
    { id: 4, icon: '🤝', label: 'Giving back' },
    { id: 5, icon: '🚫', label: 'Non-GMO' }
  ];

  return (
    <section className="brand-trust">
      <div className="container">
        <h2 className="section-title-simple">A Brand That You Can Trust</h2>
        <p className="section-subtitle">
          Our results-driven supplements are made with premium & safe ingredients
        </p>
        
        <div className="trust-badges">
          {trustBadges.map((badge) => (
            <div key={badge.id} className="trust-badge">
              <div className="trust-icon">{badge.icon}</div>
              <p className="trust-label">{badge.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandTrust;
