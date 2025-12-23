import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { saveAuth } from "../utils/auth";
import "../styles.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      const { token, user } = res.data;

      // 🔐 Save auth correctly
      saveAuth({
        token,
        userType: user.userType,
        userId: user._id,
      });

      // 🔁 Redirect by role
      if (user.userType === "customer") {
        navigate("/customer-dashboard", { replace: true });
      } else if (user.userType === "seller") {
        navigate("/seller-dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* 🔑 FORGOT PASSWORD (UI ONLY FOR NOW) */}
      <p style={{ marginTop: 12, fontSize: 14 }}>
        Forgot your password?{" "}
        <span
          className="link-btn"
          onClick={() =>
            alert("Forgot password will be added next 🔒")
          }
        >
          Reset here
        </span>
      </p>
    </div>
  );
}
