// frontend/src/pages/SellerOrders.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuth } from "../utils/auth";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const { token } = getAuth();

  useEffect(() => {
    async function fetchOrders() {
      try {
        // ⚠️ Backend API abhi available nahi hai
        // Isliye empty safe state
        setOrders([]);
      } catch (err) {
        console.error("SELLER ORDERS ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  async function updateStatus(orderId, status) {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔁 update UI without reload
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId ? { ...o, status } : o
        )
      );
    } catch (err) {
      console.error("STATUS UPDATE ERROR:", err);
      alert("Failed to update order status");
    }
  }

  if (loading) {
    return <p style={{ padding: 20 }}>Loading orders...</p>;
  }

  return (
    <div className="dashboard-container">
      <h2>Seller Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((o) => (
          <div className="order-card" key={o._id}>
            <p>
              Customer: <b>{o.customer?.name || "Customer"}</b>
            </p>

            <p>
              Status: <b>{o.status}</b>
            </p>

            <button onClick={() => updateStatus(o._id, "out-for-delivery")}>
              Out for delivery
            </button>

            <button onClick={() => updateStatus(o._id, "delivered")}>
              Delivered
            </button>
          </div>
        ))
      )}
    </div>
  );
}
