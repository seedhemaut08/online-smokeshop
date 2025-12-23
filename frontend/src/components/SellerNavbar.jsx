import React from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";
import "../styles/sellerDashboard.css";

export default function SellerNavbar({ storeName }) {
  const navigate = useNavigate();

  return (
    <nav className="seller-navbar">
      {/* LEFT */}
      <div className="seller-nav-left">
        <h2 className="seller-store-name">
          {storeName || "Your Smoke Store"}
        </h2>
      </div>

      {/* RIGHT */}
      <div className="seller-nav-right">
        <button onClick={() => navigate("/seller-dashboard")}>
          Dashboard
        </button>

        <button onClick={() => navigate("/upload-product")}>
          Design Store
        </button>

        <button onClick={() => navigate("/seller-orders")}>
          Orders
        </button>

        {/* PROFILE ICON */}
        <div
          className="seller-profile"
          onClick={() => alert("Profile settings coming next 👤")}
        >
          <span>👤</span>
        </div>

        <button
          className="logout-btn"
          onClick={() => logout(navigate)}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
