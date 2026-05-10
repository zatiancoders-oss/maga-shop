import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, LogOut, Settings } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">Bella</span>
          <span className="logo-accent">Vogue</span>
        </Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit"><Search size={20} /></button>
        </form>

        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          {isAdmin && (
            <Link to="/admin" className="navbar-item admin-link">
              <Settings size={20} />
              <span>Admin</span>
            </Link>
          )}
          
          {user ? (
            <div className="navbar-item dropdown">
              <User size={20} />
              <span>{user.name.split(' ')[0]}</span>
              <div className="dropdown-content">
                <Link to="/my-orders" className="dropdown-item">My Orders</Link>
                <button onClick={logout} className="logout-btn">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="navbar-item">
              <User size={20} />
              <span>Sign In</span>
            </Link>
          )}

          <Link to="/cart" className="navbar-item cart-link">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={24} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span>Cart</span>
          </Link>
        </div>

        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
