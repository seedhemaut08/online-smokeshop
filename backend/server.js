const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= DEBUG ================= */
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI;

if (!MONGO) {
  console.error("❌ ERROR: MONGO_URI is missing. Check your .env file!");
  process.exit(1);
}

/* ================= DB CONNECT ================= */
mongoose
  .connect(MONGO)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

/* ================= ROUTES ================= */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/sellers", require("./routes/sellers")); // 🔥 FIXED (singular)
app.use("/api/products", require("./routes/products"));
app.use("/api/stores", require("./routes/stores"));
app.use("/api/orders", require("./routes/orders"));

/* ================= ROOT ================= */
app.get("/", (req, res) => {
  res.json({ ok: true, msg: "SmokeShop backend running" });
});

/* ================= START ================= */
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
