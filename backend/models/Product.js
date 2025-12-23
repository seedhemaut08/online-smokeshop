const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    store: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    price: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    coa: {
      type: String, // PDF / image path
      default: null,
    },

    isApproved: {
      type: Boolean,
      default: false, // 🔒 ADMIN APPROVES PRODUCTS
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
