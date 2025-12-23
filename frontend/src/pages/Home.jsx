import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import vapeImage from "../assets/vape.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-smoke-bg" />
        <div className="hero-glow-circle" />

        <div className="hero-inner">
          {/* LEFT CONTENT */}
          <div className="hero-content">
            <p className="hero-tag">USA Smoke Shops • Online Marketplace</p>

            <h1 className="hero-title">
              Grow your <span>Smoke Shop</span> with a modern online storefront.
            </h1>

            <p className="hero-sub">
              Connect verified smoke shop owners with 21+ customers. List legal
              vapes, CBD flowers and premium accessories in minutes.
            </p>

            <div className="hero-badges">
              <span className="hero-badge">🔞 21+ Only</span>
              <span className="hero-badge">✅ Verified Sellers</span>
              <span className="hero-badge">🛡️ Secure Payments</span>
              <span className="hero-badge">🚚 Fast Local Delivery</span>
            </div>

            <div className="role-buttons">
              <button
                className="role-btn seller"
                onClick={() => navigate("/seller-signup")}
              >
                I&apos;m a Seller
              </button>

              <button
                className="role-btn customer"
                onClick={() => navigate("/customer-signup")}
              >
                I&apos;m a Customer
              </button>
            </div>

            <p className="hero-note">
              Already registered?{" "}
              <button
                className="link-btn"
                onClick={() => navigate("/customer-signup")}
              >
                Sign In
              </button>
            </p>
          </div>

          {/* RIGHT VISUAL */}
          <div className="hero-visual">
            <div className="hero-card">
              <div className="vape-smoke" />

              <img
                src={vapeImage}
                alt="Disposable Vape Product"
                className="hero-image"
              />

              <div className="hero-stats">
                <div className="hero-stat">
                  <h3>250+</h3>
                  <p>Active Smoke Shops</p>
                </div>
                <div className="hero-stat">
                  <h3>10k+</h3>
                  <p>Orders Processed</p>
                </div>
                <div className="hero-stat">
                  <h3>4.9★</h3>
                  <p>Average Rating</p>
                </div>
                <div className="hero-stat">
                  <h3>24/7</h3>
                  <p>Online Storefront</p>
                </div>
              </div>

              <div className="hero-card-footer">
                <span className="hero-live-dot" />
                Stores are live right now
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SELL */}
      <section className="home-section">
        <h2 className="section-title">Why Sell With Us?</h2>
        <p className="section-subtitle">
          A better storefront means more visibility, easier payments and happier
          customers.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Quick Onboarding</h3>
            <p>List products in just minutes.</p>
          </div>
          <div className="feature-card">
            <h3>Smart Analytics</h3>
            <p>Track sales and returning customers.</p>
          </div>
          <div className="feature-card">
            <h3>Boost Your Reach</h3>
            <p>Help customers find your local shop online.</p>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="home-section">
        <h2 className="section-title">Trending Products</h2>
        <p className="section-subtitle">
          Popular items customers are ordering right now
        </p>

        <div className="product-grid">
          <div className="product-card">
            <h3>Disposable Vapes</h3>
            <p>Top sellers in all US states</p>
          </div>
          <div className="product-card">
            <h3>CBD Gummies</h3>
            <p>Fast growing customer demand</p>
          </div>
          <div className="product-card">
            <h3>Bongs & Pipes</h3>
            <p>Premium glass accessories</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="home-section home-footer-banner">
        <div className="footer-banner-inner">
          <div>
            <h3>Ready to grow your store?</h3>
            <p>Join 250+ active smoke shops today</p>
          </div>
          <button
            className="primary-cta"
            onClick={() => navigate("/seller-signup")}
          >
            Start Selling
          </button>
        </div>

        <p className="legal-text">Only 21+ sellers and products allowed</p>
      </section>
    </div>
  );
}
