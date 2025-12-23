// frontend/src/pages/ProductUpload.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios"; // ✅ centralized axios
import "../styles.css";

export default function ProductUpload() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [coa, setCoa] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔐 Safety check
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userType = localStorage.getItem("userType");

    if (!token || userType !== "seller") {
      alert("Only sellers can upload products");
      navigate("/", { replace: true });
    }
  }, [navigate]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // 🌿 COA mandatory for Flowers
    if (form.category === "Flowers" && !coa) {
      return alert("COA certificate is required for Flowers");
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("category", form.category);

      if (image) data.append("image", image);
      if (coa) data.append("coa", coa);

      // ✅ token auto-attached by axios interceptor
      await api.post("/api/products/create", data);

      alert("✅ Product uploaded successfully");
      navigate("/seller-dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Product upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Upload Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Vapes">Vapes</option>
          <option value="Flowers">Flowers</option>
          <option value="Accessories">Accessories</option>
        </select>

        <label>Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        {form.category === "Flowers" && (
          <>
            <label>Upload COA (PDF / Image)</label>
            <input
              type="file"
              accept="application/pdf,image/*"
              onChange={(e) => setCoa(e.target.files[0])}
              required
            />
            <p style={{ fontSize: 12, color: "#9ca3af" }}>
              COA must comply with legal limits
            </p>
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
