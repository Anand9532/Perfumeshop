
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    const { customer, items } = req.body;

    if (!customer || !items || !items.length) {
      return res.status(400).json({
        message: 'Customer details and cart items are required.'
      });
    }

    const requiredFields = [
      'name', 'email', 'phone',
      'address', 'city', 'state', 'pincode'
    ];

    if (requiredFields.some(field => !customer[field]?.toString().trim())) {
      return res.status(400).json({
        message: 'Please provide all delivery details.'
      });
    }

    const validItems = items.map(item => ({
      productId: item.productId,
      name: item.name,
      price: Number(item.price),
      size: item.size,
      quantity: Number(item.quantity)
    }));

    const invalidItem = validItems.some(item =>
      !item.productId ||
      !item.name ||
      !item.size ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    );

    if (invalidItem) {
      return res.status(400).json({
        message: 'One or more cart items are invalid.'
      });
    }

    const totalAmount = validItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customer,
      items: validItems,
      totalAmount,
      paymentMethod: 'COD'
    });

    res.status(201).json({
      message: 'Order placed successfully!',
      order
    });

  } catch (error) {
    console.error('Order error:', error);

    res.status(500).json({
      message: 'Unable to place order.',
      error: error.message
    });
  }
});

module.exports = router;
