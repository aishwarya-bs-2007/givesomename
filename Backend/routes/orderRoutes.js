
const express = require("express");
const Order = require("../models/Order");
const Food = require("../models/Food");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Place an order
router.post("/", protect, async (req, res) => {
  try {
    const { items, deliveryAddress, phone, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    if (!deliveryAddress?.trim() || !phone?.trim()) {
      return res.status(400).json({ message: "Delivery details are required" });
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ message: "Enter a valid 10-digit phone number" });
    }

    if (!["cod", "upi", "card"].includes(paymentMethod || "cod")) {
      return res.status(400).json({ message: "Invalid payment method" });
    }

    // Fetch prices from the database instead of trusting frontend prices
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        return res.status(400).json({ message: "Invalid item quantity" });
      }

      const food = await Food.findOne({
        _id: item.foodId,
        available: true
      });

      if (!food) {
        return res.status(400).json({ message: "A selected food item is unavailable" });
      }

      subtotal += food.price * quantity;

      orderItems.push({
        food: food._id,
        name: food.name,
        price: food.price,
        quantity
      });
    }

    const deliveryFee = 30;
    const total = subtotal + deliveryFee;

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      deliveryAddress,
      phone,
      paymentMethod: paymentMethod || "cod",
      subtotal,
      deliveryFee,
      total
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get orders belonging to logged-in user
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin only)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin only)
router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const allowedStatuses = [
      "Placed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"
    ];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
