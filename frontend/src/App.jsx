import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

/* ===== PAGES ===== */
import Home from "./pages/Home";
import SellerSignup from "./pages/SellerSignup";
import CustomerSignup from "./pages/CustomerSignup";
import Login from "./pages/Login";
import CustomerDashboard from "./pages/CustomerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import ProductUpload from "./pages/ProductUpload";
import SellerOrders from "./pages/SellerOrders";
import MyOrders from "./pages/MyOrders";
import StorePage from "./pages/StorePage";
import SplashScreen from "./pages/SplashScreen";


/* ===== UTILS ===== */
import ProtectedRoute from "./components/ProtectedRoute";
import { getAuth, logout } from "./utils/auth";

/* ================= NAVBAR ================= */
function Navbar({ refreshAuth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, userType } = getAuth();

  // 🚫 Seller dashboard par normal navbar hide
  if (userType === "seller" && location.pathname.startsWith("/seller")) {
    return null;
  }

  return (
    <div className="nav">
      <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        Home
      </span>

      {!isLoggedIn && (
        <>
          <span onClick={() => navigate("/login")}>Login</span>
          <span onClick={() => navigate("/customer-signup")}>
            Customer Signup
          </span>
          <span onClick={() => navigate("/seller-signup")}>
            Seller Signup
          </span>
        </>
      )}

      {isLoggedIn && userType === "customer" && (
        <>
          <span onClick={() => navigate("/customer-dashboard")}>
            Dashboard
          </span>
          <span onClick={() => navigate("/my-orders")}>
            My Orders
          </span>
        </>
      )}

      {isLoggedIn && userType === "seller" && (
        <>
          <span onClick={() => navigate("/seller-dashboard")}>
            Seller Panel
          </span>
          <span onClick={() => navigate("/seller-orders")}>
            Orders
          </span>
        </>
      )}

      {isLoggedIn && (
        <span
          onClick={() => {
            logout();
            refreshAuth();
            navigate("/", { replace: true });
          }}
        >
          Logout
        </span>
      )}
    </div>
  );
}

/* ================= APP ================= */
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [authTick, setAuthTick] = useState(0);

  // 🔁 force UI refresh after login/logout
  const refreshAuth = () => setAuthTick((v) => v + 1);

  // 🎬 splash screen only once
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <SplashScreen />;

  return (
    <>
      <Navbar key={authTick} refreshAuth={refreshAuth} />

      <Routes>
        {/* ===== PUBLIC ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/customer-signup" element={<CustomerSignup />} />
        <Route path="/seller-signup" element={<SellerSignup />} />
        <Route path="/store/:storeId" element={<StorePage />} />

        {/* ===== CUSTOMER ===== */}
        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* ===== SELLER ===== */}
        <Route
          path="/seller-dashboard"
          element={
            <ProtectedRoute allowedRoles={["seller"]}>
              <SellerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload-product"
          element={
            <ProtectedRoute allowedRoles={["seller"]}>
              <ProductUpload />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller-orders"
          element={
            <ProtectedRoute allowedRoles={["seller"]}>
              <SellerOrders />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
