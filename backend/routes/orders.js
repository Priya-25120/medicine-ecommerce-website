const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');

// Get all orders (filter by email if provided)
router.get('/', async (req, res) => {
  try {
    const { email } = req.query;
    let query = {};
    
    // If email provided, filter by shippingAddress.email (for account page)
    if (email) {
      query = { 'shippingAddress.email': email };
    }
    
    const orders = await Order.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('userId', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create order
router.post('/', async (req, res) => {
  try {
    const { shippingAddress } = req.body;
    
    let userId = null;
    
    // Auto-create user from order shipping info
    if (shippingAddress && shippingAddress.email) {
      let user = await User.findOne({ email: shippingAddress.email });
      
      if (!user) {
        // Create new user from shipping info
        const userData = {
          name: shippingAddress.firstName + ' ' + shippingAddress.lastName,
          email: shippingAddress.email,
          password: 'guest123',
          phone: shippingAddress.phone || '',
          role: 'customer',
          status: 'active'
        };
        
        user = new User(userData);
        await user.save();
        console.log('✅ New user created from order:', user.email);
      }
      
      userId = user._id;
    }
    
    const order = new Order({
      ...req.body,
      userId: userId,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    });
    await order.save();
    
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
