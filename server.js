import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load data helpers
const getProducts = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'products.json')));
const getUsers = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'users.json')));
const getOrders = () => {
  if (!fs.existsSync(path.join(__dirname, 'data', 'orders.json'))) return [];
  return JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'orders.json')));
};

// API Routes
app.get('/api/products', (req, res) => {
  const products = getProducts();
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const products = getProducts();
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const products = getProducts();
  const newProduct = {
    ...req.body,
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    rating: 0
  };
  products.push(newProduct);
  fs.writeFileSync(path.join(__dirname, 'data', 'products.json'), JSON.stringify(products, null, 2));
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    fs.writeFileSync(path.join(__dirname, 'data', 'products.json'), JSON.stringify(products, null, 2));
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  let products = getProducts();
  const initialLength = products.length;
  products = products.filter(p => p.id !== parseInt(req.params.id));
  if (products.length < initialLength) {
    fs.writeFileSync(path.join(__dirname, 'data', 'products.json'), JSON.stringify(products, null, 2));
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

app.post('/api/orders', (req, res) => {
  const { cartItems, shippingData, total, userId } = req.body;
  const orders = getOrders();
  const newOrder = {
    id: Math.floor(Math.random() * 1000000),
    userId,
    cartItems,
    shippingData,
    total,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };
  orders.push(newOrder);
  fs.writeFileSync(path.join(__dirname, 'data', 'orders.json'), JSON.stringify(orders, null, 2));
  res.status(201).json({ message: 'Order placed successfully', order: newOrder });
});

app.get('/api/admin/orders', (req, res) => {
  const orders = getOrders();
  res.json(orders);
});

// Serve static files from the Vite build folder in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
