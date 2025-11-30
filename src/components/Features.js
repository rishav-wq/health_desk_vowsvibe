import React from 'react';
import './Features.css';

function Features() {
  const features = [
    {
      id: 1,
      title: '100% Natural Components',
      subtitle: 'Nature-Powered Wellness You Can Trust',
      description: 'We harness the goodness of nature to create supplements enriched with premium, research-backed superfood extracts. Each formula is carefully crafted to promote overall vitality and deliver proven health benefits. At Health Desk Care, we uphold the highest standards of quality, safety, and regulatory compliance, ensuring every product you choose is both effective and trustworthy.',
      image: '🍊',
      button: 'Learn More'
    },
    {
      id: 2,
      title: 'Research-Backed Formulations',
      subtitle: 'Formulated with Clinically Tested Ingredients',
      description: 'We combine the expertise of our physicians with the latest health data and medical research, ensuring every supplement is thoughtfully formulated for maximum benefit.',
      image: '🧪',
      button: 'Learn More'
    },
    {
      id: 3,
      title: 'Eco-Conscious Manufacturing',
      subtitle: 'Sustainable from Source to Shelf',
      description: 'Our supplements are crafted in certified facilities that meet and exceed industry standards — ensuring exceptional quality while minimizing environmental impact. Through eco-friendly processes and a commitment to reducing our carbon footprint, we create wellness solutions that are as good for the planet as they are for you.',
      image: '🏭',
      button: 'Learn More'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-header">
          <h2 className="section-title-simple">Health Care Desk</h2>
          <h3 className="features-subtitle">The Future Of Smart Health</h3>
          <p className="section-description">
            At Health Care Desk, we are committed to producing supplements that harness the power of all-natural 
            superfoods. Our products help support the body's natural processes, improving our customers' quality of life.
          </p>
        </div>

        <div className="features-list">
          {features.map((feature, index) => (
            <div key={feature.id} className={`feature-item ${index % 2 === 1 ? 'reverse' : ''}`}>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <h4 className="feature-subtitle">{feature.subtitle}</h4>
                <p className="feature-description">{feature.description}</p>
                <button className="btn-secondary">{feature.button}</button>
              </div>
              <div className="feature-image">
                <div className="feature-icon">{feature.image}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
