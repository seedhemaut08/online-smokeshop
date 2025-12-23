const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const Product = require("../models/Product");
const Seller = require("../models/Seller");
const Store = require("../models/Store");
const auth = require("../middleware/auth");
const allowRoles = require("../middleware/roles");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

/* ===== CREATE PRODUCT (SELLER ONLY) ===== */
router.post(
  "/create",
  auth,
  allowRoles("seller"),
  upload.fields([{ name: "image" }, { name: "coa" }]),
  async (req, res) => {
    try {
      const { name, description, price, category } = req.body;

      const seller = await Seller.findOne({ user: req.user._id });
      if (!seller) return res.status(400).json({ msg: "Seller not found" });

      const store = await Store.findOne({ owner: seller._id });
      if (!store) return res.status(400).json({ msg: "Store not found" });

      const product = new Product({
        store: store._id,
        name,
        description,
        price,
        category,
        image: req.files.image?.[0]?.path || "",
        coa: req.files.coa?.[0]?.path || null,
      });

      await product.save();
      res.json({ success: true, product });
    } catch (err) {
      res.status(500).json({ msg: "Server error" });
    }
  }
);

module.exports = router;
