// frontend/src/pages/StorePage.jsx

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles.css";
import { useCart } from "../context/CartContext";

export default function StorePage() {
  const { storeId } = useParams();
  const { addToCart } = useCart();

  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const storeRes = await axios.get(
          `http://localhost:5000/api/stores/${storeId}`
        );

        const productRes = await axios.get(
          `http://localhost:5000/api/products/store/${storeId}`
        );

        setStore(storeRes.data || null);
        setProducts(Array.isArray(productRes.data) ? productRes.data : []);
      } catch (err) {
        console.error("STORE PAGE ERROR:", err);
        setStore(null);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [storeId]);

  if (loading) return <p className="loading-text">Loading store...</p>;
  if (!store) return <p className="empty-text">Store not found</p>;

  return (
    <div className="store-page">
      {/* STORE HEADER */}
      <div className="store-header">
        <img
          src={store.imageUrl || "/placeholder-store.jpg"}
          alt={store.shopName}
          className="store-banner"
        />

        <div className="store-info">
          <h1>{store.shopName}</h1>
          <p>{store.address || "Address not available"}</p>

          <div className="store-meta">
            <span>⭐ {store.rating || "4.5"}</span>
            <span>{store.city || "Local Store"}</span>
          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <h2 className="section-title">Products</h2>

      {products.length === 0 ? (
        <p className="empty-text">No products available</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <img
                src={product.image || "/placeholder-product.png"}
                alt={product.name}
              />

              <h4>{product.name}</h4>
              <p>₹ {product.price}</p>

              <button
                onClick={() => addToCart(product)}
                className="primary-cta"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
