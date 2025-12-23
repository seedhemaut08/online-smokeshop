const mongoose = require("mongoose");

const StoreSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
      required: true,
      unique: true,
    },

    name: { type: String, required: true, trim: true },

    description: { type: String, default: "" },

    category: { type: String, default: "Smoke Shop" },

    state: { type: String, default: "USA" },

    city: { type: String, default: "" },

    address: { type: String, default: "" },

    imageUrl: {
      type: String,
      default: "https://via.placeholder.com/600x400",
    },

    rating: { type: Number, default: 4.5 },

    deliveryTime: { type: String, default: "20–30 min" },

    isOpen: { type: Boolean, default: true },

    isActive: {
      type: Boolean,
      default: false, // 🔒 ADMIN WILL ACTIVATE
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Store", StoreSchema);
