import React from 'react';
import './CharitableInitiatives.css';

function CharitableInitiatives() {
  const organizations = [
    { id: 1, name: 'Prostate Cancer Foundation', icon: '🎗️' },
    { id: 2, name: 'American Tinnitus Association', icon: '👂' },
    { id: 3, name: 'U.S. Pain Foundation', icon: '🤲' },
    { id: 4, name: 'American Diabetes Association', icon: '💙' },
    { id: 5, name: 'American Heart Association', icon: '❤️' }
  ];

  return (
    <section className="charitable-initiatives">
      <div className="container">
        <h2 className="section-title-white">Our Charitable Initiatives</h2>
        <h3 className="section-subtitle-white">Health Care Desk Gives Back</h3>
        <p className="section-description-white">
          At Health Care Desk, a portion of our profits are committed to supporting charities and global health research initiatives.
        </p>
        
        <div className="organizations-grid">
          {organizations.map((org) => (
            <div key={org.id} className="organization-card">
              <div className="org-icon">{org.icon}</div>
              <p className="org-name">{org.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CharitableInitiatives;
