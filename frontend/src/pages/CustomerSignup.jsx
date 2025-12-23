import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CustomerSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
  });

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (Number(form.age) < 21) {
      alert("You must be 21+ to create an account");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        ...form,
        age: Number(form.age),
        userType: "customer", // ⭐ VERY IMPORTANT FIX!
      });

      alert("Signup successful! Redirecting...");

      // Save login info
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userType", "customer");
      localStorage.setItem("city", "USA"); // Default city until location added

      navigate("/customer-dashboard");
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.response?.data?.msg || err.message));
    }
  }

  return (
    <div className="card">
      <h2>Customer Signup (21+ only)</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />

        <input
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />

        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
