import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles.css";
import { useNavigate } from "react-router-dom";
import { getAuth, logout } from "../utils/auth";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { token, userType, userId } = getAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get("http://localhost:5000/api/products/all");
      setProducts(res.data.products || []);
    } catch (err) {
      console.error("FETCH PRODUCTS ERROR:", err);
      alert("Unable to load products");
    } finally {
      setLoading(false);
    }
  }

  function handleAddToCart(product) {
    if (!token || userType !== "customer") {
      alert("Please login as a customer to add products");
      return navigate("/customer-signup");
    }

    addToCart(product);
    alert(`Added to cart: ${product.title}`);
  }

  function handleEdit(productId) {
    navigate(`/edit-product/${productId}`);
  }

  async function handleDelete(productId) {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/products/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchProducts();
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert("Failed to delete product");
    }
  }

  if (loading) {
    return <p className="loading-text">Loading products...</p>;
  }

  return (
    <div className="products-container">
      <h1 className="section-title">Explore Smoke Shop Products</h1>

      {products.length === 0 ? (
        <p style={{ opacity: 0.7 }}>No products available</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card-ui" key={p._id}>
              {p.image && (
                <img
                  src={`http://localhost:5000/${p.image}`}
                  alt={p.title}
                  className="product-image"
                />
              )}

              <h3 className="product-title">{p.title}</h3>
              <p className="product-price">${p.price}</p>
              <span className="product-category">{p.category}</span>

              {p.category === "Flowers" && p.coa && (
                <span className="coa-badge">COA Verified</span>
              )}

              <div className="product-actions">
                {/* CUSTOMER */}
                {userType === "customer" && (
                  <button
                    className="primary-cta small"
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                )}

                {/* SELLER (only own products) */}
                {userType === "seller" &&
                  p.seller?.user === userId && (
                    <div className="seller-actions">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(p._id)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(p._id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
