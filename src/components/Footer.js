import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMail } from 'react-icons/fi';
import styles from './Footer.module.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      console.log('Newsletter signup:', email);
      alert('Thank you for subscribing to our newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Company Info */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Furnest</h3>
            <p className={styles.footerDescription}>
              Transform your home with our handcrafted furniture that combines style, comfort and 
              quality. Made in India with love.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><Link to="/" className={styles.footerLink}>Home</Link></li>
              <li><Link to="/shop" className={styles.footerLink}>Shop</Link></li>
              <li><Link to="/about" className={styles.footerLink}>About Us</Link></li>
              <li><Link to="/contact" className={styles.footerLink}>Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Customer Service</h4>
            <ul className={styles.linkList}>
              <li><a href="#" className={styles.footerLink}>Shipping Info</a></li>
              <li><a href="#" className={styles.footerLink}>Returns</a></li>
              <li><a href="#" className={styles.footerLink}>Size Guide</a></li>
              <li><a href="#" className={styles.footerLink}>FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Stay Updated</h4>
            <p className={styles.newsletterText}>
              Subscribe to our newsletter for latest updates and special offers.
            </p>
            <form className={styles.newsletterForm} onSubmit={handleNewsletterSubmit}>
              <div className={styles.inputContainer}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.emailInput}
                  required
                />
                <button type="submit" className={styles.subscribeButton}>
                  <FiMail />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            <p>&copy; 2024 Furnest. All rights reserved. Made in India with ❤️</p>
          </div>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;