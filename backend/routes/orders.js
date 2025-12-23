const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");
const allowRoles = require("../middleware/roles");

/* CUSTOMER PLACE ORDER */
router.post("/create", auth, allowRoles("customer"), async (req, res) => {
  const order = new Order({
    customer: req.user._id,
    ...req.body,
  });

  await order.save();
  res.json(order);
});

/* CUSTOMER ORDERS */
router.get("/customer", auth, allowRoles("customer"), async (req, res) => {
  const orders = await Order.find({ customer: req.user._id });
  res.json(orders);
});

/* SELLER UPDATE STATUS */
router.put(
  "/:id/status",
  auth,
  allowRoles("seller"),
  async (req, res) => {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  }
);

module.exports = router;
