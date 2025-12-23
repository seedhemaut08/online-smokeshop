const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    /* ================= RELATIONS ================= */

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    store: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

    /* ================= ITEMS ================= */

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        name: {
          type: String,
          default: "",
        },
        price: {
          type: Number,
          default: 0,
        },
        qty: {
          type: Number,
          default: 1,
        },
      },
    ],

    /* ================= PAYMENT ================= */

    totalAmount: {
      type: Number,
      required: true,
    },

    /* ================= STATUS ================= */

    status: {
      type: String,
      enum: ["placed", "accepted", "out-for-delivery", "delivered"],
      default: "placed",
    },

    /* ================= DELIVERY ================= */

    deliveryAddress: {
      type: String,
      default: "", // ❗ made optional to avoid crashes
    },
  },
  {
    timestamps: true,
  }
);

/* ✅ SAFE EXPORT */
module.exports =
  mongoose.models.Order || mongoose.model("Order", orderSchema);
