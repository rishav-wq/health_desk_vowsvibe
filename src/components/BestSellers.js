import React from 'react';
import './BestSellers.css';

function BestSellers() {
  const products = [
    {
      id: 1,
      name: 'Dent Pure',
      image: '🦷',
      rating: 5
    },
    {
      id: 2,
      name: 'True Fem',
      image: '💊',
      rating: 5
    },
    {
      id: 3,
      name: 'Vita Renew',
      image: '💊',
      rating: 5
    },
    {
      id: 4,
      name: 'ProstaZen',
      image: '💊',
      rating: 5
    },
    {
      id: 5,
      name: 'Nerve Freedom',
      image: '💊',
      rating: 5
    }
  ];

  const badges = ['Results-Driven', 'All-Natural', 'Non-GMO', 'Cruelty-Free'];

  return (
    <section className="best-sellers">
      <div className="container">
        <h2 className="section-title-simple">Our Best Sellers</h2>
        <p className="section-subtitle">
          Formulated with science-backed all-natural ingredients, our unique supplements support holistic health, healing & wellness.
        </p>
        
        <div className="badges-row">
          {badges.map((badge, index) => (
            <span key={index} className="badge">{badge}</span>
          ))}
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card card">
              <div className="product-image">
                <span className="product-icon">{product.image}</span>
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="stars">
                {'★'.repeat(product.rating)}
              </div>
              <button className="btn-secondary">Shop Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
