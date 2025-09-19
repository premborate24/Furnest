import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { products, categories, testimonials } from '../data';
import styles from './Homepage.module.css';

const Homepage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [email, setEmail] = useState('');

  // Get bestsellers (first 6 products for demo)
  const bestsellers = products.slice(0, 6);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      console.log('Newsletter signup:', email);
      alert('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <div className={styles.homepage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>Transform Your Home</h1>
            <p className={styles.heroSubtitle}>
              Discover beautiful, handcrafted furniture that brings comfort and style to every room of your home. 
              Made in India, Made with Love.
            </p>
            <Link to="/shop" className={`btn btn-primary ${styles.heroButton}`}>
              Shop Now
              <FiArrowRight />
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg" 
            alt="Beautiful furnished living room"
          />
        </div>
      </section>

      {/* Featured Categories */}
      <section className={styles.categories}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.categoryGrid}>
            {categories.map((category) => (
              <Link 
                key={category.id}
                to={`/shop?category=${category.slug}`}
                className={styles.categoryCard}
              >
                <div className={styles.categoryImage}>
                  <img src={category.image} alt={category.name} />
                </div>
                <div className={styles.categoryInfo}>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className={styles.bestsellers}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Best Sellers</h2>
            <Link to="/shop" className={styles.viewAllLink}>
              View All Products
              <FiArrowRight />
            </Link>
          </div>
          <div className={styles.productsGrid}>
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <div className="container">
          <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
          <div className={styles.testimonialContainer}>
            <button 
              className={styles.testimonialNav}
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <FiChevronLeft />
            </button>
            
            <div className={styles.testimonialCard}>
              <div className={styles.testimonialContent}>
                <p className={styles.testimonialText}>
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className={styles.testimonialAuthor}>
                  <img 
                    src={testimonials[currentTestimonial].image} 
                    alt={testimonials[currentTestimonial].name}
                    className={styles.authorImage}
                  />
                  <span className={styles.authorName}>
                    {testimonials[currentTestimonial].name}
                  </span>
                </div>
              </div>
            </div>

            <button 
              className={styles.testimonialNav}
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <FiChevronRight />
            </button>
          </div>

          {/* Testimonial Dots */}
          <div className={styles.testimonialDots}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${index === currentTestimonial ? styles.activeDot : ''}`}
                onClick={() => setCurrentTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletter}>
        <div className="container">
          <div className={styles.newsletterContent}>
            <h2 className={styles.newsletterTitle}>Stay Connected With Us</h2>
            <p className={styles.newsletterText}>
              Get updates for new products, special offers and design inspiration.
            </p>
            <form className={styles.newsletterForm} onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.newsletterInput}
                required
              />
              <button type="submit" className={`btn btn-primary ${styles.newsletterButton}`}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;