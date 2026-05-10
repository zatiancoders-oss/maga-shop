import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="loader">Loading...</div>;
  if (!product) return <div className="error-msg">Product not found</div>;

  return (
    <div className="product-details-page animate-fade-in">
      <Link to="/" className="back-btn"><ArrowLeft size={20} /> Back to results</Link>
      
      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.name}</h1>
          
          <div className="details-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  fill={i < Math.floor(product.rating) ? "#ff9900" : "none"} 
                  color={i < Math.floor(product.rating) ? "#ff9900" : "#ccc"} 
                />
              ))}
            </div>
            <span>{product.rating} Rating</span>
          </div>
          
          <div className="details-price">₹{product.price.toLocaleString('en-IN')}</div>
          
          <p className="details-description">{product.description}</p>
          
          <div className="purchase-actions">
            <div className="stock-info">
              {product.countInStock > 0 ? (
                <span className="in-stock">In Stock ({product.countInStock} available)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>
            
            <button 
              className="add-to-cart-large" 
              onClick={() => addToCart(product)}
              disabled={product.countInStock === 0}
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
          
          <div className="trust-badges">
            <div className="badge">
              <Truck size={24} />
              <span>Free Delivery</span>
            </div>
            <div className="badge">
              <RefreshCw size={24} />
              <span>30-Day Returns</span>
            </div>
            <div className="badge">
              <ShieldCheck size={24} />
              <span>Secure Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
