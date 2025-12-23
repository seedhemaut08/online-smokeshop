const mongoose = require("mongoose");

const sellerSchema = new mongoose.Schema(
  {
    // 🔗 Link to User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // 🏪 Store name
    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    // 📱 WhatsApp contact
    whatsapp: {
      type: String,
      default: "",
    },

    // 📄 License image filename
    licenseImage: {
      type: String,
      default: null,
    },

    // 💳 Bank details
    bankDetails: {
      accountName: { type: String, default: "" },
      accountNumber: { type: String, default: "" },
      ifsc: { type: String, default: "" },
      bankName: { type: String, default: "" },
    },

    // ✅ Admin verification
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Seller", sellerSchema);
