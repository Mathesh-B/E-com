const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Read products from JSON file
const getProducts = () => {
  const filePath = path.join(__dirname, 'products.json');
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'E-Commerce API is running!', version: '1.0.0' });
});

app.get('/api/products', (req, res) => {
  try {
    const products = getProducts();
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load products', error: error.message });
  }
});

app.get('/api/products/:id', (req, res) => {
  try {
    const products = getProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load product', error: error.message });
  }
});

app.get('/api/categories', (req, res) => {
  try {
    const products = getProducts();
    const categories = [...new Set(products.map(p => p.category))];
    const categoryData = categories.map(cat => ({
      name: cat,
      count: products.filter(p => p.category === cat).length,
    }));
    res.json({ success: true, data: categoryData });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load categories', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
});
