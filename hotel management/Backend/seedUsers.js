require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const users = [
  {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    password: "Rahul@123"
  },
  {
    name: "Amit Verma",
    email: "amit@gmail.com",
    password: "Amit@123"
  },
  {
    name: "Priya Singh",
    email: "priya@gmail.com",
    password: "Priya@123"
  },
  {
    name: "Neha Gupta",
    email: "neha@gmail.com",
    password: "Neha@123"
  },
  {
    name: "Karan Kumar",
    email: "karan@gmail.com",
    password: "Karan@123"
  }
];

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const user of users) {
      await User.updateOne(
        { email: user.email },
        { $setOnInsert: user },
        { upsert: true }
      );
    }

    console.log("5 Users Added Successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedUsers();