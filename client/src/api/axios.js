import axios from "axios";
const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://food-ordering-app-production-c229.up.railway.app/api",
});

// attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;