import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import CheckoutPage from './pages/CheckoutPage';
import MyOrdersPage from './pages/MyOrdersPage';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app-container">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/my-orders" element={<MyOrdersPage />} />
              </Routes>
            </main>
          <footer className="footer">
            <div className="footer-content">
              <div className="footer-brand">
                <span className="logo-text">Mega</span>
                <span className="logo-accent">Store</span>
                <p>Premium quality tech gear delivered to your doorstep.</p>
              </div>
              <div className="footer-links-container">
                <div className="footer-column">
                  <h4>Shop</h4>
                  <Link to="/">All Products</Link>
                  <Link to="/">New Arrivals</Link>
                  <Link to="/">Best Sellers</Link>
                </div>
                <div className="footer-column">
                  <h4>Support</h4>
                  <a href="#">Help Center</a>
                  <a href="#">Shipping Policy</a>
                  <a href="#">Returns</a>
                </div>
                <div className="footer-column">
                  <h4>Company</h4>
                  <a href="#">About Us</a>
                  <a href="#">Contact</a>
                  <a href="#">Privacy</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 MegaStore. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  </AuthProvider>
  );
}

export default App;
