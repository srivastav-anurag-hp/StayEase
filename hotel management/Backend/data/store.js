const bcrypt = require("bcryptjs");

const salt = bcrypt.genSaltSync(10);

const users = [
  {
    id: "usr-admin",
    name: "Admin User",
    email: "admin@stayease.in",
    password: bcrypt.hashSync("password123", salt),
    role: "Admin",
  },
  {
    id: "usr-guest",
    name: "Aarav Sharma",
    email: "guest@stayease.in",
    password: bcrypt.hashSync("password123", salt),
    role: "Customer",
  },
];

const hotels = [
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
];

const bookings = [];

module.exports = { users, hotels, bookings };
