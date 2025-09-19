import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    // Show a brief success message
    alert(`${product.name} added to cart!`);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Quick view for:', product.name);
    // This could open a modal in a real implementation
  };

  return (
    <div 
      className={styles.productCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className={styles.productLink}>
        <div className={styles.imageContainer}>
          <img 
            src={product.image} 
            alt={product.name}
            className={styles.productImage}
          />
          {isHovered && (
            <div className={styles.overlay}>
              <button 
                className={styles.overlayButton}
                onClick={handleQuickView}
                title="Quick View"
              >
                <FiEye />
              </button>
            </div>
          )}
        </div>
        
        <div className={styles.productInfo}>
          <h3 className={styles.productName}>{product.name}</h3>
          <p className={styles.productDescription}>{product.description}</p>
          <div className={styles.priceContainer}>
            <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
          </div>
          
          <button 
            className={styles.addToCartButton}
            onClick={handleAddToCart}
          >
            <FiShoppingCart />
            Add to Cart
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;