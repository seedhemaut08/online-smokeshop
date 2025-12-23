// frontend/src/pages/MyOrders.jsx

import React, { useEffect, useState } from "react";
import api from "../utils/axios";
import { getAuth } from "../utils/auth";
import "../styles.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const { token } = getAuth();

  useEffect(() => {
    async function fetchOrders() {
      try {
        if (!token) return;

        const res = await api.get("/api/orders/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data || []);
      } catch (err) {
        console.error("MY ORDERS ERROR:", err);
        alert("Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [token]);

  if (loading) {
    return (
      <div className="dashboard-container">
        <h2>Loading your orders...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">My Orders</h1>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <h3>Order #{order._id.slice(-6)}</h3>
              <p>Status: <strong>{order.status}</strong></p>
              <p>Total: ₹ {order.totalAmount}</p>
              <p>
                Date:{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
