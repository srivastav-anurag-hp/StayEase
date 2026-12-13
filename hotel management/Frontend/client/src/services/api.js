import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach JWT token from localStorage to every outgoing request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("stayease_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const ALL_AMENITIES = [
  "Wi-Fi",
  "Breakfast",
  "Parking",
  "Pool",
  "Gym",
  "Restaurant",
];

export default API;