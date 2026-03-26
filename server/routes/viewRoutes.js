const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');

// Landing page
router.get('/', async (req, res) => {
  try {
    const featuredProducts = await Product.find().limit(6).sort({ createdAt: -1 });
    res.render('landing', { title: 'LuxeGems - Luxury Jewelry', products: featuredProducts });
  } catch (error) {
    res.render('error', { title: 'Error', error: error.message });
  }
});

// Product listing
router.get('/products', async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    if (category) {
      query.category = category;
    }
    const products = await Product.find(query).sort({ createdAt: -1 });
    res.render('products', { title: 'Our Collection', products, search: search || '', category: category || '' });
  } catch (error) {
    res.render('error', { title: 'Error', error: error.message });
  }
});

// Product details
router.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).render('404', { title: 'Product Not Found' });
    const relatedProducts = await Product.find({ category: product.category, _id: { $ne: product._id } }).limit(4);
    res.render('product-detail', { title: product.name, product, relatedProducts });
  } catch (error) {
    res.render('error', { title: 'Error', error: error.message });
  }
});

// Add product page (admin)
router.get('/add-product', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  res.render('add-product', { title: 'Add Product' });
});

// Search results
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    let products = [];
    if (q) {
      products = await Product.find({
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { category: { $regex: q, $options: 'i' } }
        ]
      });
    }
    res.render('search', { title: 'Search Results', products, query: q || '' });
  } catch (error) {
    res.render('error', { title: 'Error', error: error.message });
  }
});

// Cart page
router.get('/cart', (req, res) => {
  res.render('cart', { title: 'Shopping Cart' });
});

// Checkout page
router.get('/checkout', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  res.render('checkout', { title: 'Checkout', paypalClientId: process.env.PAYPAL_CLIENT_ID });
});

// Payment success
router.get('/payment-success', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  res.render('payment-success', { title: 'Payment Successful' });
});

// Payment failure
router.get('/payment-failed', (req, res) => {
  res.render('payment-failed', { title: 'Payment Failed' });
});

// Order history
router.get('/orders', async (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  try {
    const orders = await Order.find({ userId: req.session.user._id }).sort({ createdAt: -1 });
    res.render('orders', { title: 'Order History', orders });
  } catch (error) {
    res.render('error', { title: 'Error', error: error.message });
  }
});

// Login page
router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('login', { title: 'Login' });
});

// Register page
router.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('register', { title: 'Register' });
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
