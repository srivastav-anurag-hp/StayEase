require("dotenv").config();
const mongoose = require("mongoose");

const Hotel = require("./models/Hotel");
const Service = require("./models/Service");

const services = [
  {
    name: "Free WiFi",
    category: "Internet",
    description: "High speed internet access",
    price: 0
  },
  {
    name: "Swimming Pool",
    category: "Recreation",
    description: "Access to swimming pool",
    price: 300
  },
  {
    name: "Restaurant",
    category: "Food",
    description: "Hotel restaurant service",
    price: 500
  },
  {
    name: "Room Service",
    category: "Room",
    description: "24 hour room service",
    price: 200
  },
  {
    name: "Gym",
    category: "Fitness",
    description: "Access to hotel gym",
    price: 250
  },
  {
    name: "Spa",
    category: "Relaxation",
    description: "Premium spa service",
    price: 1000
  },
  {
    name: "Parking",
    category: "Transport",
    description: "Secure vehicle parking",
    price: 100
  }
];

async function seedServices() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected!");

    const hotels = await Hotel.find();

    if (hotels.length === 0) {
      throw new Error("No hotels found. Seed hotels first.");
    }

    let count = 0;

    for (const hotel of hotels) {
      for (const service of services) {
        await Service.updateOne(
          {
            hotel: hotel._id,
            name: service.name
          },
          {
            $set: {
              ...service,
              hotel: hotel._id,
              isAvailable: true
            }
          },
          { upsert: true }
        );

        count++;
      }
    }

    console.log(`${count} Services Added Successfully!`);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedServices();