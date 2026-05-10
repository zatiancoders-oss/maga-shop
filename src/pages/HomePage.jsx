import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Filter, X, ChevronDown } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filters state
  const [activeCategory, setActiveCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [activeCategory, maxPrice, selectedSize, selectedColor, products]);

  const applyFilters = () => {
    let result = products;

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    result = result.filter(p => p.price <= maxPrice);

    if (selectedSize !== 'All') {
      result = result.filter(p => p.sizes && p.sizes.includes(selectedSize));
    }

    if (selectedColor !== 'All') {
      result = result.filter(p => p.colors && p.colors.includes(selectedColor));
    }

    setFilteredProducts(result);
  };

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const allSizes = ['All', ...new Set(products.flatMap(p => p.sizes || []))];
  const allColors = ['All', ...new Set(products.flatMap(p => p.colors || []))];

  if (loading) return <div className="loader">Loading products...</div>;
  if (error) return <div className="error-msg">{error}</div>;

  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">NEW COLLECTION 2026</span>
          <h1>Define Your Elegance</h1>
          <p>Discover timeless fashion curated for the modern woman. Sophistication in every stitch.</p>
          <button className="shop-now-btn">Explore Collection</button>
        </div>
      </section>

      <div className="shop-container">
        {/* Sidebar Filters */}
        <aside className={`filter-sidebar ${showFilters ? 'active' : ''}`}>
          <div className="filter-header">
            <h3>Filters</h3>
            <button className="close-filters" onClick={() => setShowFilters(false)}><X size={20} /></button>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-options">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={activeCategory === cat ? 'active' : ''}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Max Price: ₹{maxPrice}</h4>
            <input 
              type="range" 
              min="0" 
              max="100000" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="price-slider"
            />
          </div>

          <div className="filter-group">
            <h4>Size</h4>
            <div className="size-chips">
              {allSizes.map(size => (
                <button 
                  key={size} 
                  className={selectedSize === size ? 'active' : ''}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Color</h4>
            <div className="color-options">
              {allColors.map(color => (
                <button 
                  key={color} 
                  className={selectedColor === color ? 'active' : ''}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <button className="reset-filters" onClick={() => {
            setActiveCategory('All');
            setMaxPrice(100000);
            setSelectedSize('All');
            setSelectedColor('All');
          }}>Reset Filters</button>
        </aside>

        <main className="products-main">
          <div className="section-header-row">
            <h2 className="section-title">The Boutique</h2>
            <button className="mobile-filter-btn" onClick={() => setShowFilters(true)}>
              <Filter size={18} /> Filters
            </button>
            <div className="results-count">{filteredProducts.length} items found</div>
          </div>

          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <h3>No products match your filters</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HomePage;
