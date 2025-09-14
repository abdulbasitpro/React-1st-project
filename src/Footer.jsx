import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We provide the best quality products with customer satisfaction as
            our top priority. Shop with confidence!
          </p>
        </div>


        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>
            <i className="fas fa-map-marker-alt footer-icon"></i> 123 Commerce
            St, City, Country
          </p>
          <p>
            <i className="fas fa-phone footer-icon"></i> +1 (555) 123-4567
          </p>
          <p>
            <i className="fas fa-envelope footer-icon"></i> support@shop.com
          </p>
        </div>

        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Subscribe to our newsletter for updates</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2023 Your Company Name. All rights reserved.</p>
        <div className="footer-social">
          <span className="social-icon">
            <i className="fab fa-facebook-f"></i>
          </span>
          <span className="social-icon">
            <i className="fab fa-twitter"></i>
          </span>
          <span className="social-icon">
            <i className="fab fa-instagram"></i>
          </span>
          <span className="social-icon">
            <i className="fab fa-linkedin-in"></i>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
