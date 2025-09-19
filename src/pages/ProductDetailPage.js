import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiChevronRight, FiMinus, FiPlus, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { products } from '../data';
import styles from './ProductDetailPage.module.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Set default color if not selected - Hook must be called before any conditional returns
  useEffect(() => {
    if (product && product.colors && product.colors.length > 0 && !selectedColor) {
      setSelectedColor(product.colors[0]);
    }
  }, [product, selectedColor]);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <div className="container">
          <h1>Product Not Found</h1>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/shop" className="btn btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => prev > 1 ? prev - 1 : 1);
  };

  return (
    <div className={styles.productDetail}>
      <div className="container">
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs}>
          <Link to="/">Home</Link>
          <FiChevronRight />
          <Link to="/shop">Shop</Link>
          <FiChevronRight />
          <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
          <FiChevronRight />
          <span>{product.name}</span>
        </nav>

        {/* Product Main Content */}
        <div className={styles.productContent}>
          {/* Image Gallery */}
          <div className={styles.imageGallery}>
            <div className={styles.mainImage}>
              <img 
                src={product.gallery ? product.gallery[selectedImage] : product.image} 
                alt={product.name}
              />
            </div>
            {product.gallery && product.gallery.length > 1 && (
              <div className={styles.thumbnails}>
                {product.gallery.map((image, index) => (
                  <button
                    key={index}
                    className={`${styles.thumbnail} ${selectedImage === index ? styles.activeThumbnail : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`${product.name} view ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className={styles.productInfo}>
            <h1 className={styles.productTitle}>{product.name}</h1>
            <p className={styles.productPrice}>₹{product.price.toLocaleString('en-IN')}</p>
            <p className={styles.productDescription}>{product.description}</p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className={styles.colorSelection}>
                <h4>Color:</h4>
                <div className={styles.colorOptions}>
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`${styles.colorOption} ${selectedColor === color ? styles.selectedColor : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selection */}
            <div className={styles.quantitySelection}>
              <h4>Quantity:</h4>
              <div className={styles.quantityControls}>
                <button 
                  className={styles.quantityButton}
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  <FiMinus />
                </button>
                <span className={styles.quantityDisplay}>{quantity}</span>
                <button 
                  className={styles.quantityButton}
                  onClick={incrementQuantity}
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button 
              className={styles.addToCartButton}
              onClick={handleAddToCart}
            >
              <FiShoppingCart />
              Add to Cart - ₹{(product.price * quantity).toLocaleString('en-IN')}
            </button>

            {/* Product Features */}
            {product.features && (
              <div className={styles.features}>
                <h4>Features:</h4>
                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className={styles.productTabs}>
          <div className={styles.tabHeaders}>
            <button
              className={`${styles.tabHeader} ${activeTab === 'description' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button
              className={`${styles.tabHeader} ${activeTab === 'additional' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('additional')}
            >
              Additional Information
            </button>
            <button
              className={`${styles.tabHeader} ${activeTab === 'reviews' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'description' && (
              <div className={styles.tabPanel}>
                <h3>Product Description</h3>
                <p>{product.longDescription || product.description}</p>
              </div>
            )}

            {activeTab === 'additional' && (
              <div className={styles.tabPanel}>
                <h3>Additional Information</h3>
                <table className={styles.infoTable}>
                  <tbody>
                    <tr>
                      <td>Dimensions</td>
                      <td>{product.dimensions || 'Not specified'}</td>
                    </tr>
                    <tr>
                      <td>Category</td>
                      <td>{product.category}</td>
                    </tr>
                    <tr>
                      <td>In Stock</td>
                      <td>{product.inStock ? 'Yes' : 'No'}</td>
                    </tr>
                    {product.colors && (
                      <tr>
                        <td>Available Colors</td>
                        <td>{product.colors.join(', ')}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className={styles.tabPanel}>
                <h3>Customer Reviews</h3>
                <div className={styles.reviewsPlaceholder}>
                  <p>No reviews yet. Be the first to review this product!</p>
                  <button className="btn btn-outline">Write a Review</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;