const express = require("express");
const router = express.Router();
const Store = require("../models/Store");

/* GET ACTIVE STORES */
router.get("/", async (req, res) => {
  const stores = await Store.find({ isActive: true });
  res.json(stores);
});

/* SEARCH STORES */
router.get("/search", async (req, res) => {
  const q = req.query.q || "";
  const stores = await Store.find({
    isActive: true,
    name: { $regex: q, $options: "i" },
  });
  res.json(stores);
});

/* SINGLE STORE */
router.get("/:id", async (req, res) => {
  const store = await Store.findById(req.params.id);
  if (!store) return res.status(404).json({ msg: "Store not found" });
  res.json(store);
});

module.exports = router;
