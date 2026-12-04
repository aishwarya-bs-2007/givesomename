
const express = require("express");
const Food = require("../models/Food");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Get all available food items
router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = { available: true };

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { restaurant: { $regex: search, $options: "i" } }
      ];
    }

    const foods = await Food.find(filter).sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add food (admin only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update food (admin only)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!food) return res.status(404).json({ message: "Food not found" });

    res.json(food);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete food (admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) return res.status(404).json({ message: "Food not found" });

    res.json({ message: "Food deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
