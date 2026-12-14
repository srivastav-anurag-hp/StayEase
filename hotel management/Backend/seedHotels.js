require("dotenv").config();
const mongoose = require("mongoose");
const Hotel = require("./models/Hotel");

const hotels = [
  {
    name: "The Grand Palace",
    city: "Delhi",
    address: "Connaught Place, New Delhi",
    description: "Luxury hotel with premium facilities.",
    rating: 4.8,
    price: 4500,
    image: "",
    amenities: ["Free WiFi", "Swimming Pool", "AC", "Restaurant"],
    facilities: ["Parking", "Gym", "Room Service"],
    available: true
  },
  {
    name: "Royal Comfort Hotel",
    city: "Mumbai",
    address: "Andheri West, Mumbai",
    description: "Comfortable rooms with modern facilities.",
    rating: 4.5,
    price: 3200,
    image: "",
    amenities: ["Free WiFi", "AC", "TV"],
    facilities: ["Restaurant", "Parking"],
    available: true
  },
  {
    name: "Mountain View Resort",
    city: "Manali",
    address: "Mall Road, Manali",
    description: "Beautiful resort with mountain views.",
    rating: 4.9,
    price: 5500,
    image: "",
    amenities: ["Free WiFi", "Mountain View", "AC"],
    facilities: ["Restaurant", "Spa", "Parking"],
    available: true
  },
  {
    name: "City Inn",
    city: "Lucknow",
    address: "Hazratganj, Lucknow",
    description: "Affordable hotel for family stays.",
    rating: 4.2,
    price: 2000,
    image: "",
    amenities: ["Free WiFi", "AC", "TV"],
    facilities: ["Restaurant", "Room Service"],
    available: true
  },
  {
    name: "Ocean Pearl",
    city: "Goa",
    address: "Calangute Beach, Goa",
    description: "Premium beachside hotel.",
    rating: 4.7,
    price: 6000,
    image: "",
    amenities: ["Free WiFi", "Swimming Pool", "AC"],
    facilities: ["Restaurant", "Spa", "Parking"],
    available: true
  }
];

async function seedHotels() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    for (const hotel of hotels) {
      await Hotel.updateOne(
        { name: hotel.name, city: hotel.city },
        { $set: hotel },
        { upsert: true }
      );
    }

    console.log("5 Hotels Added Successfully!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedHotels();