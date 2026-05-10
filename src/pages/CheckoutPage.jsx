import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CreditCard, Truck, ShieldCheck, CheckCircle } from 'lucide-react';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const [formData, setFormData] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
    paymentMethod: 'Credit Card'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/orders', {
        userId: user?.id,
        cartItems,
        total: cartTotal,
        shippingData: formData
      });
      setLoading(false);
      setOrderSuccess(true);
      clearCart();
    } catch (err) {
      alert('Failed to place order');
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="order-success-page animate-fade-in">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle size={80} color="#4caf50" />
          </div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase. Your order is being processed.</p>
          <button onClick={() => navigate('/')} className="continue-btn">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page animate-fade-in">
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-section">
            <h2><Truck size={20} /> Shipping Address</h2>
            <div className="form-grid">
              <input type="text" placeholder="Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} required />
              <input type="text" placeholder="City" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} required />
              <input type="text" placeholder="Postal Code" value={formData.postalCode} onChange={e => setFormData({...formData, postalCode: e.target.value})} required />
              <input type="text" placeholder="Country" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} required />
            </div>
          </div>

          <div className="form-section">
            <h2><CreditCard size={20} /> Payment Method</h2>
            <div className="payment-options">
              <label className="payment-option">
                <input type="radio" name="payment" checked={formData.paymentMethod === 'Credit Card'} onChange={() => setFormData({...formData, paymentMethod: 'Credit Card'})} />
                <span>Credit Card</span>
              </label>
              <label className="payment-option">
                <input type="radio" name="payment" checked={formData.paymentMethod === 'PayPal'} onChange={() => setFormData({...formData, paymentMethod: 'PayPal'})} />
                <span>PayPal</span>
              </label>
            </div>
          </div>

          <button type="submit" className="place-order-btn" disabled={loading}>
            {loading ? 'Processing...' : `Place Order (₹${cartTotal.toLocaleString('en-IN')})`}
          </button>
        </form>

        <div className="order-summary-box">
          <h3>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item.id} className="summary-item">
              <span>{item.name} x {item.qty}</span>
              <span>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="trust-info">
            <p><ShieldCheck size={14} /> Secure Payment</p>
            <p><CheckCircle size={14} /> Satisfaction Guaranteed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
