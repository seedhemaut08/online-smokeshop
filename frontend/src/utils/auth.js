// frontend/src/utils/auth.jsx

const AUTH_KEYS = [
  "token",
  "userType",
  "userId",
  "sellerId",
  "storeId",
];

/* ================= SAVE AUTH ================= */
export function saveAuth({
  token,
  userType,
  userId,
  sellerId = null,
  storeId = null,
}) {
  if (token) localStorage.setItem("token", token);
  if (userType) localStorage.setItem("userType", userType);
  if (userId) localStorage.setItem("userId", userId);

  if (sellerId) {
    localStorage.setItem("sellerId", sellerId);
  } else {
    localStorage.removeItem("sellerId");
  }

  if (storeId) {
    localStorage.setItem("storeId", storeId);
  } else {
    localStorage.removeItem("storeId");
  }
}

/* ================= GET AUTH ================= */
export function getAuth() {
  const token = localStorage.getItem("token");
  const userType = localStorage.getItem("userType");
  const userId = localStorage.getItem("userId");
  const sellerId = localStorage.getItem("sellerId");
  const storeId = localStorage.getItem("storeId");

  const isLoggedIn = Boolean(token && userType);

  return {
    token,
    userType,
    userId,
    sellerId,
    storeId,
    isLoggedIn,
  };
}

/* ================= LOGOUT ================= */
export function logout(navigate) {
  AUTH_KEYS.forEach((key) => localStorage.removeItem(key));

  if (navigate) {
    navigate("/", { replace: true });
  }

  // force clean UI state (important for navbar + protected routes)
  setTimeout(() => {
    window.location.reload();
  }, 50);
}
