import React from 'react';
import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      product: 'TestoBites',
      image: '💊',
      rating: 5,
      text: 'TestoBites has been a game changer when it comes to my stamina and energy levels. I can truly feel a difference in my sex drive and virility as well. Highly recommended!',
      author: 'Ryan R.'
    },
    {
      id: 2,
      product: 'Vita Renew',
      image: '💊',
      rating: 5,
      text: 'My pain therapist recommended this product to me and I was surprised by how well it worked. I can see a marked improvement in my Skin Care.',
      author: 'Jamie Fields'
    },
    {
      id: 3,
      product: 'Nerve Freedom',
      image: '💊',
      rating: 5,
      text: 'I have been an RN for 20 years and love helping people find solutions to their health issues.NF Product is my go-to natural product for my pain hands down.',
      author: 'Anonymous'
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title-simple">Verified Customer Testimonials</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card card">
              <div className="testimonial-header">
                <div className="testimonial-image">{testimonial.image}</div>
                <div>
                  <h4 className="testimonial-product">{testimonial.product}</h4>
                  <div className="stars">
                    {'★'.repeat(testimonial.rating)}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">- {testimonial.author}</p>
            </div>
          ))}
        </div>

        <div className="brand-footer">
          <div className="brand-logo">
            <div className="logo-icon">
              <div className="logo-cross">+</div>
            </div>
            <span className="logo-text">HEALTH DESK</span>
          </div>
          <button className="btn-secondary follow-btn">Follow Us</button>
          <div className="social-icons">
            <a href="#facebook" className="social-icon">📘</a>
            <a href="#twitter" className="social-icon">🐦</a>
            <a href="#telegram" className="social-icon">✈️</a>
            <a href="#linkedin" className="social-icon">💼</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
