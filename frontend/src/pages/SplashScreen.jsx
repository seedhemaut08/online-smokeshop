import React from "react";
import "../styles.css";
import smokeVideo from "../assets/smoke.mp4";

export default function SplashScreen() {
  return (
    <div className="splash-container">

      {/* REAL SMOKE VIDEO BACKGROUND */}
      <video
        className="smoke-video"
        src={smokeVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* DARK OVERLAY SO VIDEO LOOKS REAL */}
      <div className="overlay"></div>

      {/* TITLE */}
      <h1 className="splash-title">Welcome to Smoke Storefront</h1>
    </div>
  );
}
