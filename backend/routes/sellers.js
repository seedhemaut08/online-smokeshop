const express = require("express");
const router = express.Router();
const Seller = require("../models/Seller");
const auth = require("../middleware/auth");

/**
 * ✅ CREATE SELLER STORE
 * POST /api/sellers/create
 */
router.post("/create", auth, async (req, res) => {
  try {
    // 🔒 Prevent duplicate store
    const existingSeller = await Seller.findOne({ user: req.user._id });
    if (existingSeller) {
      return res.status(400).json({
        msg: "Seller store already exists",
      });
    }

    const {
      shopName,
      whatsapp,
      bankDetails,
    } = req.body;

    if (!shopName) {
      return res.status(400).json({ msg: "Shop name is required" });
    }

    const seller = await Seller.create({
      user: req.user._id,
      shopName,
      whatsapp,
      bankDetails,
      isVerified: false,
    });

    res.status(201).json(seller);
  } catch (err) {
    console.error("SELLER CREATE ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

/**
 * ✅ GET LOGGED-IN SELLER STORE
 * GET /api/sellers/my-store
 */
router.get("/my-store", auth, async (req, res) => {
  try {
    const seller = await Seller.findOne({ user: req.user._id });

    if (!seller) {
      return res.status(404).json({
        msg: "Seller store not found",
      });
    }

    res.json(seller);
  } catch (err) {
    console.error("MY STORE ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;