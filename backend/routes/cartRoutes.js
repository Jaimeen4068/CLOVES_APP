const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Cart = require("../models/Cart");


// ==============================
// GET - All Cart Items
// ==============================
router.get("/", async (req, res) => {
  try {
    const items = await Cart.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ==============================
// POST - Add To Cart
// ==============================
router.post("/", async (req, res) => {
  try {
    const { productId, name, price, image, quantity } = req.body;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid Product ID" });
    }

    // Check if product already in cart
    const existingItem = await Cart.findOne({ productId });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return res.json(existingItem);
    }

    const newItem = new Cart({
      productId,
      name,
      price,
      image,
      quantity,
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ==============================
// PUT - Update Quantity
// ==============================
router.put("/:id", async (req, res) => {
  try {
    const { quantity } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Cart ID" });
    }

    const item = await Cart.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    item.quantity = quantity;
    await item.save();

    res.json(item);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ==============================
// DELETE - Remove Item
// ==============================
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Cart ID" });
    }

    const deletedItem = await Cart.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item removed from cart" });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
