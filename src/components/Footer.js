import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3 className="footer-title">Have a Question?</h3>
            <p className="footer-text">
              Check out our FAQs where we answer the most commonly asked questions about our products.
            </p>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-title">Connect With Us</h3>
            <p className="footer-text">
              Have questions or need help? Our dedicated customer support team is here to assist you!
            </p>
            <p className="footer-phone">1-800-822-7777</p>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-title">We're Social</h3>
            <p className="footer-text">
              Like us, follow us!, find us online. We love connecting with our community!
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">© 2024 Health Desk Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
