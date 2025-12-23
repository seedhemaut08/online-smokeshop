import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles.css";
import heroImage from "../assets/seller-hero.png";
import { getAuth } from "../utils/auth";

export default function SellerDashboard() {
  const { token } = getAuth();

  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStore() {
      if (!token) {
        setError("Not authenticated");
        setLoading(false);
        return;
      }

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
      } catch (err) {
        console.error("SELLER DASHBOARD ERROR:", err);
        setError("Unable to load seller dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchStore();
  }, [token]);

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        Loading seller dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "red" }}>
        {error}
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* CENTER CONTENT */}
      <div
        style={{
          background: "rgba(255,255,255,0.92)",
          padding: "40px 50px",
          borderRadius: "18px",
          maxWidth: "520px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        <h1
          style={{
            marginBottom: 10,
            fontSize: 28,
            fontWeight: 800,
            color: "#111",
            textTransform: "capitalize",
          }}
        >
          {store.shopName}
        </h1>

        <p style={{ color: "#555", marginBottom: 18 }}>
          Seller Dashboard
        </p>

        <p style={{ fontSize: 14, marginBottom: 22 }}>
          Store Status:{" "}
          {store.isVerified ? (
            <span style={{ color: "green", fontWeight: 600 }}>
              Approved
            </span>
          ) : (
            <span style={{ color: "#d97706", fontWeight: 600 }}>
              Pending Approval
            </span>
          )}
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
          <button
            disabled={!store.isVerified}
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              border: "none",
              cursor: store.isVerified ? "pointer" : "not-allowed",
              background: store.isVerified
                ? "#111"
                : "#9ca3af",
              color: "white",
              fontWeight: 700,
            }}
          >
            Design Your Store
          </button>

          <button
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              border: "1px solid #111",
              background: "transparent",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            View Orders
          </button>
        </div>

        {!store.isVerified && (
          <p
            style={{
              fontSize: 12,
              color: "#6b7280",
              marginTop: 16,
            }}
          >
            Your store is under admin review. You’ll be able to add products
            once approved.
          </p>
        )}
      </div>
    </div>
  );
}