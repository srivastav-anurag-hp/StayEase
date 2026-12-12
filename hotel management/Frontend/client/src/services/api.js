import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("stayease_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const INITIAL_HOTELS = [
  {
    id: "htl-101",
    name: "The Courtyard Residence",
    city: "Gurugram",
    address: "Sector 44, Institutional Area, Gurugram",
    rating: 4.6,
    pricePerNight: 4200,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    amenities: ["Wi-Fi", "Breakfast", "Parking", "Gym"],
    description:
      "A quiet business and family hotel located near Cyber City and metro transit.",
    rooms: [
      { id: "rm-101a", type: "Standard Queen", capacity: 2, price: 4200, available: 4 },
      { id: "rm-101b", type: "Executive King", capacity: 2, price: 5800, available: 2 },
      { id: "rm-101c", type: "Family Suite", capacity: 4, price: 7900, available: 1 },
    ],
  },
  {
    id: "htl-102",
    name: "Amber Arch Hotel",
    city: "Jaipur",
    address: "Bani Park, Station Road, Jaipur",
    rating: 4.4,
    pricePerNight: 3100,
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80",
    amenities: ["Wi-Fi", "Pool", "Parking", "Restaurant"],
    description:
      "Courtyard property with stone architecture, rooftop dining, and direct access to the old city.",
    rooms: [
      { id: "rm-102a", type: "Deluxe Twin", capacity: 2, price: 3100, available: 6 },
      { id: "rm-102b", type: "Courtyard King", capacity: 3, price: 4600, available: 3 },
    ],
  },
  {
    id: "htl-103",
    name: "Cedar Ridge Lodge",
    city: "Shimla",
    address: "Chotta Shimla, Mall Road Extension",
    rating: 4.7,
    pricePerNight: 4900,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80",
    amenities: ["Wi-Fi", "Breakfast", "Restaurant", "Heater"],
    description:
      "Hillside stay overlooking the valley with heated rooms and private balconies.",
    rooms: [
      { id: "rm-103a", type: "Valley View Double", capacity: 2, price: 4900, available: 3 },
      { id: "rm-103b", type: "Pine Suite", capacity: 4, price: 7200, available: 2 },
    ],
  },
  {
    id: "htl-104",
    name: "Marine Point Suites",
    city: "Mumbai",
    address: "Colaba Causeway, South Mumbai",
    rating: 4.5,
    pricePerNight: 6400,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
    amenities: ["Wi-Fi", "Gym", "Breakfast", "Airport Shuttle"],
    description:
      "Contemporary suites within walking distance of the waterfront and commercial district.",
    rooms: [
      { id: "rm-104a", type: "City Queen", capacity: 2, price: 6400, available: 5 },
      { id: "rm-104b", type: "Corner Suite", capacity: 3, price: 8900, available: 2 },
    ],
  },
];

export const ALL_AMENITIES = [
  "Wi-Fi",
  "Breakfast",
  "Parking",
  "Pool",
  "Gym",
  "Restaurant",
];

export const DEFAULT_USERS = [
  {
    id: "usr-admin",
    name: "Admin User",
    email: "admin@stayease.in",
    password: "password123",
    role: "Admin",
  },
  {
    id: "usr-guest",
    name: "Aarav Sharma",
    email: "guest@stayease.in",
    password: "password123",
    role: "Customer",
  },
];

export default API;