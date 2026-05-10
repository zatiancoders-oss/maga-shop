import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Users, ShoppingBag, DollarSign, CheckCircle, Clock, Plus, Trash2, Edit } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('orders');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    price: '', 
    category: '', 
    description: '', 
    image: '', 
    countInStock: '',
    sizes: '',
    colors: '' 
  });
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, productsRes] = await Promise.all([
        axios.get('/api/admin/orders'),
        axios.get('/api/products')
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/products/${id}`);
        fetchData();
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', {
        ...newProduct,
        price: parseFloat(newProduct.price),
        countInStock: parseInt(newProduct.countInStock),
        sizes: newProduct.sizes.split(',').map(s => s.trim()).filter(s => s !== ''),
        colors: newProduct.colors.split(',').map(c => c.trim()).filter(c => c !== '')
      });
      alert('Product added successfully! It will now appear on the main website.');
      setShowAddModal(false);
      setNewProduct({ name: '', price: '', category: '', description: '', image: '', countInStock: '', sizes: '', colors: '' });
      fetchData();
    } catch (err) {
      alert('Failed to add product');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewProduct({ ...newProduct, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const stats = [
    { title: 'Total Sales', value: `₹${orders.reduce((acc, o) => acc + o.total, 0).toLocaleString('en-IN')}`, icon: <DollarSign />, color: '#4caf50' },
    { title: 'Orders', value: orders.length, icon: <ShoppingBag />, color: '#2196f3' },
    { title: 'Products', value: products.length, icon: <Package />, color: '#ff9800' },
    { title: 'Customers', value: [...new Set(orders.map(o => o.userId))].length || 1, icon: <Users />, color: '#9c27b0' },
  ];

  if (loading) return <div className="loader">Loading Dashboard...</div>;

  return (
    <div className="admin-dashboard animate-fade-in">
      <div className="admin-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <div className="admin-tabs">
          <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>Orders</button>
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>Products</button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card" style={{ borderLeft: `4px solid ${stat.color}` }}>
            <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <p>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {activeTab === 'orders' ? (
        <div className="orders-section section-card animate-fade-in">
          <div className="section-header">
            <h2>Recent Orders</h2>
            <div className="order-stats-hint">Total: {orders.length} orders</div>
          </div>
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Customer Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td className="bold-text">#{order.id}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="price-text">₹{order.total.toLocaleString('en-IN')}</td>
                    <td><span className={`status-badge ${order.status.toLowerCase()}`}>{order.status}</span></td>
                    <td>
                      <button className="view-btn">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="products-section section-card animate-fade-in">
          <div className="section-header">
            <h2>Product Management</h2>
            <button className="add-btn" onClick={() => setShowAddModal(true)}>
              <Plus size={18} /> <span>Add New Product</span>
            </button>
          </div>
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>In Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td className="bold-text">{product.name}</td>
                    <td className="price-text">₹{product.price.toLocaleString('en-IN')}</td>
                    <td><span className="category-tag">{product.category}</span></td>
                    <td>{product.countInStock}</td>
                    <td className="actions-cell">
                      <button className="edit-btn" title="Edit"><Edit size={16} /></button>
                      <button className="delete-btn" onClick={() => handleDeleteProduct(product.id)} title="Delete"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Add New Product</h3>
            <form onSubmit={handleAddProduct} className="admin-form">
              <div className="form-group-admin">
                <label>Product Title</label>
                <input type="text" placeholder="e.g. Wireless Mouse" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
              </div>
              <div className="form-row-admin">
                <div className="form-group-admin">
                  <label>Sizes (comma separated)</label>
                  <input type="text" placeholder="S, M, L, XL" value={newProduct.sizes} onChange={e => setNewProduct({...newProduct, sizes: e.target.value})} />
                </div>
                <div className="form-group-admin">
                  <label>Colors (comma separated)</label>
                  <input type="text" placeholder="Pink, Black, White" value={newProduct.colors} onChange={e => setNewProduct({...newProduct, colors: e.target.value})} />
                </div>
              </div>
              <div className="form-row-admin">
                <div className="form-group-admin">
                  <label>Price (₹)</label>
                  <input type="number" step="0.01" placeholder="99.99" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                </div>
                <div className="form-group-admin">
                  <label>Stock Quantity</label>
                  <input type="number" placeholder="50" value={newProduct.countInStock} onChange={e => setNewProduct({...newProduct, countInStock: e.target.value})} required />
                </div>
              </div>
              <div className="form-group-admin">
                <label>Category</label>
                <input type="text" placeholder="e.g. Electronics" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} required />
              </div>
              <div className="form-group-admin">
                <label>Product Image</label>
                <div 
                  className={`drag-drop-zone ${dragActive ? 'active' : ''} ${newProduct.image ? 'has-image' : ''}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  {newProduct.image ? (
                    <div className="preview-container">
                      <img src={newProduct.image} alt="Preview" />
                      <div className="change-overlay">Click or Drag to Change</div>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <Plus size={32} />
                      <p>Drag & Drop Image or Click to Upload</p>
                      <span>Supports: JPG, PNG, WEBP</span>
                    </div>
                  )}
                  <input 
                    id="file-upload"
                    type="file" 
                    className="hidden-input" 
                    onChange={(e) => handleFile(e.target.files[0])}
                    accept="image/*"
                  />
                </div>
                <div className="or-divider">OR</div>
                <input 
                  type="text" 
                  placeholder="Paste Image URL instead..." 
                  value={newProduct.image && !newProduct.image.startsWith('data:') ? newProduct.image : ''} 
                  onChange={e => setNewProduct({...newProduct, image: e.target.value})} 
                />
              </div>
              <div className="form-group-admin">
                <label>Description</label>
                <textarea placeholder="Tell customers about this product..." value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} required />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowAddModal(false)} className="cancel-btn">Cancel</button>
                <button type="submit" className="save-btn">Add to Store</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
