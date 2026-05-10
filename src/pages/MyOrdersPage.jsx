import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Package, Calendar, DollarSign, CheckCircle, Clock } from 'lucide-react';
import './MyOrdersPage.css';

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/orders');
        // In a real app, the backend would filter by userId. Here we do it on frontend.
        const userOrders = data.filter(o => o.userId === user?.id);
        setOrders(userOrders);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  if (loading) return <div className="loader">Loading your orders...</div>;

  return (
    <div className="my-orders-page animate-fade-in">
      <h1 className="page-title">My Orders</h1>
      
      {orders.length === 0 ? (
        <div className="no-orders">
          <Package size={60} color="#ccc" />
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet. Start shopping!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="header-item">
                  <span>ORDER PLACED</span>
                  <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                </div>
                <div className="header-item">
                  <span>TOTAL</span>
                  <strong>₹{order.total.toLocaleString('en-IN')}</strong>
                </div>
                <div className="header-item">
                  <span>ORDER #</span>
                  <strong>{order.id}</strong>
                </div>
                <div className="status-item">
                  {order.status === 'Paid' ? <CheckCircle size={18} color="green" /> : <Clock size={18} color="orange" />}
                  <span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span>
                </div>
              </div>
              
              <div className="order-body">
                {order.cartItems.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.qty} | Price: ₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
