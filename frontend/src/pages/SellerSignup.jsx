import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { saveAuth } from "../utils/auth";
import "../styles.css";

export default function SellerSignup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    shopName: "",
    whatsapp: "",
    accountName: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    agree: false,
  });

  const [license, setLicense] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    // ✅ validations
    if (!form.agree) {
      alert("Please accept the legal agreement");
      return;
    }

    if (!license) {
      alert("Store license image is required");
      return;
    }

    setLoading(true);

    try {
      /* ================== 1️⃣ REGISTER USER ================== */
      const userRes = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone,
          userType: "seller",
        }
      );

      const { token, user } = userRes.data;

      if (!token || !user?._id) {
        throw new Error("Invalid auth response");
      }

      /* ================== 2️⃣ SAVE AUTH ================== */
      saveAuth({
        token,
        userType: "seller",
        userId: user._id,
      });

      /* ================== 3️⃣ CREATE SELLER PROFILE ================== */
      const data = new FormData();

      // 🔴 IMPORTANT: schema expects `user`, NOT email
      data.append("user", user._id);
      data.append("shopName", form.shopName);
      data.append("whatsapp", form.whatsapp);

      // bankDetails object (backend-safe)
      data.append("accountName", form.accountName);
      data.append("accountNumber", form.accountNumber);
      data.append("ifsc", form.ifsc);
      data.append("bankName", form.bankName);

      // 🔴 IMPORTANT: backend expects licenseImage
      data.append("licenseImage", license);

      await axios.post(
        "http://localhost:5000/api/sellers/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Seller account created successfully");
      navigate("/seller-dashboard", { replace: true });

    } catch (err) {
      console.error("SELLER SIGNUP ERROR:", err.response?.data || err.message);

      alert(
        err.response?.data?.msg ||
        err.response?.data?.message ||
        "Seller signup failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Seller Onboarding</h2>
      <p>Please provide a valid store license.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <hr />

        <input
          placeholder="Shop name"
          value={form.shopName}
          onChange={(e) => setForm({ ...form, shopName: e.target.value })}
          required
        />

        <input
          placeholder="WhatsApp number"
          value={form.whatsapp}
          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
        />

        <label>Upload store license (image)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setLicense(e.target.files[0])}
          required
        />

        <hr />

        <h4>Bank details (for payouts)</h4>

        <input
          placeholder="Account name"
          value={form.accountName}
          onChange={(e) =>
            setForm({ ...form, accountName: e.target.value })
          }
        />

        <input
          placeholder="Account number"
          value={form.accountNumber}
          onChange={(e) =>
            setForm({ ...form, accountNumber: e.target.value })
          }
        />

        <input
          placeholder="IFSC / routing"
          value={form.ifsc}
          onChange={(e) => setForm({ ...form, ifsc: e.target.value })}
        />

        <input
          placeholder="Bank name"
          value={form.bankName}
          onChange={(e) => setForm({ ...form, bankName: e.target.value })}
        />

        <label style={{ marginTop: 10, display: "block" }}>
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) =>
              setForm({ ...form, agree: e.target.checked })
            }
          />{" "}
          I confirm I will follow all state laws.
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Seller Account"}
        </button>
      </form>
    </div>
  );
}
