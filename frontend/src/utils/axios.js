// frontend/src/utils/axios.js

import axios from "axios";

// 🔹 Create axios instance
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// 🔐 Automatically attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
