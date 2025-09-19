import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import styles from './PageNotFound.module.css';

const PageNotFound = () => {
  return (
    <div className={styles.notFoundPage}>
      <div className="container">
        <div className={styles.notFoundContent}>
          <div className={styles.errorCode}>404</div>
          
          <div className={styles.errorMessage}>
            <h1>Oops! Page Not Found</h1>
            <p>
              It looks like the page you're looking for has been moved, deleted, 
              or doesn't exist. Don't worry, it happens to the best of us!
            </p>
          </div>

          <div className={styles.suggestions}>
            <h2>Here's what you can do:</h2>
            <ul>
              <li>Check the URL for any typos</li>
              <li>Go back to the previous page</li>
              <li>Visit our homepage</li>
              <li>Browse our furniture collection</li>
            </ul>
          </div>

          <div className={styles.actionButtons}>
            <Link to="/" className={`btn btn-primary ${styles.homeButton}`}>
              <FiHome />
              Go Home
            </Link>
            <Link to="/shop" className={`btn btn-outline ${styles.shopButton}`}>
              <FiShoppingBag />
              Browse Furniture
            </Link>
            <button 
              className={`btn btn-secondary ${styles.backButton}`}
              onClick={() => window.history.back()}
            >
              <FiArrowLeft />
              Go Back
            </button>
          </div>

          <div className={styles.helpSection}>
            <h3>Still need help?</h3>
            <p>
              If you believe this is an error, please{' '}
              <Link to="/contact" className={styles.contactLink}>
                contact our support team
              </Link>
              {' '}and we'll be happy to help you find what you're looking for.
            </p>
          </div>

          <div className={styles.illustration}>
            <div className={styles.furnitureIcon}>
              🪑
            </div>
            <p className={styles.illustrationText}>
              Even our furniture knows this page is missing!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;