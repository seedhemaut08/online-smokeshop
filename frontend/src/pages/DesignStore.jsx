import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuth } from "../utils/auth";
import "../styles.css";

export default function DesignStore() {
  const { token } = getAuth();

  const [store, setStore] = useState(null);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================= LOAD STORE ================= */
  useEffect(() => {
    async function fetchStore() {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/sellers/my-store",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setStore(res.data);
        setDescription(res.data.storeDescription || "");
      } catch (err) {
        console.error("DESIGN STORE ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStore();
  }, [token]);

  /* ================= CATEGORY ================= */
  function addCategory() {
    if (!newCategory.trim()) return;
    setCategories([...categories, newCategory.trim()]);
    setNewCategory("");
  }

  if (loading) {
    return <p style={{ padding: 40 }}>Loading store designer...</p>;
  }

  return (
    <div className="designer-container">
      <h1 className="designer-title">Design Your Store</h1>

      {/* STORE INFO */}
      <div className="designer-card">
        <h3>Store Information</h3>

        <label>Store Name</label>
        <input value={store.shopName} disabled />

        <label>Description</label>
        <textarea
          placeholder="Describe your store..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="upload-row">
          <div>
            <label>Store Logo</label>
            <input type="file" />
          </div>

          <div>
            <label>Store Banner</label>
            <input type="file" />
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="designer-card">
        <h3>Product Categories</h3>

        <div className="category-input">
          <input
            placeholder="e.g. Disposable Vapes"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button onClick={addCategory}>Add</button>
        </div>

        <div className="category-list">
          {categories.map((cat, i) => (
            <span key={i} className="category-chip">
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* OFFERS */}
      <div className="designer-card">
        <h3>Sales & Events</h3>

        <div className="offer-grid">
          <div className="offer-box">🎄 Christmas Sale</div>
          <div className="offer-box">🖤 Black Friday</div>
          <div className="offer-box">🎆 New Year</div>
          <div className="offer-box">🦃 Thanksgiving</div>
        </div>

        <p className="muted">
          (Discount logic will be connected later)
        </p>
      </div>

      {/* SAVE */}
      <div className="designer-actions">
        <button className="primary-cta">
          Save & Publish Store
        </button>
      </div>
    </div>
  );
}
