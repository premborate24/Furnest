import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { products } from '../data';
import styles from './ProductListingPage.module.css';

const ProductListingPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: { min: 0, max: 1000 },
    colors: []
  });
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories and colors for filters
  const categories = [...new Set(products.map(p => p.category))];
  const colors = [...new Set(products.flatMap(p => p.colors || []))];

  useEffect(() => {
    let filtered = [...products];

    // Apply search filter
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter from URL
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      filtered = filtered.filter(product => product.category === categoryParam);
    }

    // Apply category filters
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.includes(product.category)
      );
    }

    // Apply price range filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange.min && 
      product.price <= filters.priceRange.max
    );

    // Apply color filters
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product => 
        product.colors && product.colors.some(color => 
          filters.colors.includes(color)
        )
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [filters, sortBy, searchParams]);

  const handleCategoryChange = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleColorChange = (color) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const handlePriceChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev.priceRange,
        [field]: parseInt(value) || 0
      }
    }));
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      priceRange: { min: 0, max: 1000 },
      colors: []
    });
  };

  return (
    <div className={styles.shopPage}>
      <div className="container">
        <div className={styles.pageHeader}>
          <h1>Shop Furniture</h1>
          <p>Discover our complete collection of beautiful, handcrafted furniture</p>
        </div>

        <div className={styles.shopContent}>
          {/* Mobile Filter Toggle */}
          <button 
            className={styles.mobileFilterToggle}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiFilter />
            Filters
          </button>

          {/* Sidebar Filters */}
          <aside className={`${styles.sidebar} ${showFilters ? styles.showFilters : ''}`}>
            <div className={styles.filterHeader}>
              <h3>Filters</h3>
              <button 
                className={styles.closeMobileFilters}
                onClick={() => setShowFilters(false)}
              >
                <FiX />
              </button>
            </div>

            {/* Category Filter */}
            <div className={styles.filterSection}>
              <h4>Category</h4>
              {categories.map(category => (
                <label key={category} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                  />
                  <span className={styles.checkmark}></span>
                  {category}
                </label>
              ))}
            </div>

            {/* Price Range Filter */}
            <div className={styles.filterSection}>
              <h4>Price Range</h4>
              <div className={styles.priceInputs}>
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.priceRange.min}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className={styles.priceInput}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.priceRange.max}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className={styles.priceInput}
                />
              </div>
            </div>

            {/* Color Filter */}
            <div className={styles.filterSection}>
              <h4>Color</h4>
              {colors.map(color => (
                <label key={color} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.colors.includes(color)}
                    onChange={() => handleColorChange(color)}
                  />
                  <span className={styles.checkmark}></span>
                  {color}
                </label>
              ))}
            </div>

            <button className={styles.clearFilters} onClick={clearFilters}>
              Clear All Filters
            </button>
          </aside>

          {/* Main Content */}
          <main className={styles.mainContent}>
            {/* Sort and Results Header */}
            <div className={styles.resultsHeader}>
              <p className={styles.resultsCount}>
                Showing {filteredProducts.length} of {products.length} products
              </p>
              <div className={styles.sortContainer}>
                <label htmlFor="sort">Sort by:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={styles.sortSelect}
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className={styles.productsGrid}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className={styles.noProducts}>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search terms</p>
                  <button className="btn btn-primary" onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div 
          className={styles.mobileOverlay}
          onClick={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

export default ProductListingPage;