// frontend/src/pages/CustomerDashboard.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios";
import "../styles.css";

export default function CustomerDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchStores() {
      try {
        // ✅ PUBLIC ROUTE — no auth needed
        const res = await api.get("/api/stores");
        setStores(res.data || []);
      } catch (err) {
        console.error("STORE FETCH ERROR:", err);
        alert("Failed to load stores");
      } finally {
        setLoading(false);
      }
    }

    fetchStores();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <h2>Loading stores...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Nearby Smoke Shops</h1>

      {stores.length === 0 ? (
        <p>No stores available right now</p>
      ) : (
        <div className="zomato-grid">
          {stores.map((store) => (
            <div
              className="z-card"
              key={store._id}
              onClick={() => navigate(`/store/${store._id}`)}
            >
              <div className="z-img-wrapper">
                <img
                  src={store.imageUrl}
                  alt={store.name}
                  className="z-img"
                />
                <span className="z-rating">
                  ⭐ {store.rating || "New"}
                </span>
              </div>

              <h3 className="z-name">{store.name}</h3>
              <p className="z-cat">{store.category || "Smoke Shop"}</p>

              <div className="z-meta-line">
                <span>{store.city || "USA"}</span>
                <span>{store.deliveryTime}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
