const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },

    phone: { type: String, required: true },

    phoneVerified: {
      type: Boolean,
      default: false,
    },

    age: {
      type: Number,
      required: function () {
        return this.userType === "customer";
      },
    },

    city: { type: String, default: "USA" },

    state: { type: String, default: "" },

    userType: {
      type: String,
      enum: ["customer", "seller", "admin"],
      default: "customer",
      required: true,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    blockReason: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
