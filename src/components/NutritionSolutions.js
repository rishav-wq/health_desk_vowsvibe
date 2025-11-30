import React from 'react';
import './NutritionSolutions.css';

function NutritionSolutions() {
  const solutions = [
    {
      id: 1,
      title: 'Weight Loss',
      description: 'Safe and effective natural supplements designed to support healthy weight management.',
      icon: '⚖️'
    },
    {
      id: 2,
      title: 'Immunity',
      description: 'Strengthen your immune system with powerful natural ingredients and antioxidants.',
      icon: '🛡️',
      badge: 'GOVIND MISHRA'
    },
    {
      id: 3,
      title: 'Skin Care',
      description: 'Nourish your skin from within with vitamins and minerals for a healthy glow.',
      icon: '✨'
    },
    {
      id: 4,
      title: "Men's Health",
      description: 'Specialized formulas to support men\'s vitality, energy, and overall wellness.',
      icon: '💪',
      badge: 'ANUPAM UCHARY'
    },
    {
      id: 5,
      title: "Women's Health",
      description: 'Targeted nutrition to support hormonal balance and women\'s health needs.',
      icon: '🌸'
    }
  ];

  return (
    <section className="nutrition-solutions">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Nutrition Solutions<br />
            for Your Complete Well-Being
          </h2>
        </div>
        <div className="solutions-grid">
          {solutions.map((solution) => (
            <div key={solution.id} className="solution-card card">
              {solution.badge && (
                <div className="solution-badge">{solution.badge}</div>
              )}
              <div className="solution-icon">{solution.icon}</div>
              <h3 className="solution-title">{solution.title}</h3>
              <p className="solution-description">{solution.description}</p>
              <button className="btn-primary">Buy now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NutritionSolutions;
