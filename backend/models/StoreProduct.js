const mongoose = require("mongoose");

const StoreProductSchema = new mongoose.Schema(
  {
    // Which store is selling this product
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    // Which product they are selling
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    // Store-specific price (each store can sell same product at different price)
    price: {
      type: Number,
      required: true,
    },

    // Quantity available in that store
    stock: {
      type: Number,
      default: 0,
    },

    // Fast delivery vs shipped
    deliveryTime: {
      type: String,
      default: "10–20 min",
    },

    // State or location where this store operates
    state: {
      type: String,
      required: true,
    },

    // Optional city-level delivery (if you want hyperlocal)
    city: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StoreProduct", StoreProductSchema);
