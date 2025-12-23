// frontend/src/components/ProtectedRoute.jsx

import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getAuth } from "../utils/auth";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isLoggedIn, userType } = getAuth();
  const location = useLocation();

  // 🚫 Not logged in → go to login
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // 🚫 Logged in but wrong role → go home
  if (allowedRoles && !allowedRoles.includes(userType)) {
    return <Navigate to="/" replace />;
  }

  // ✅ Allowed
  return children;
}
