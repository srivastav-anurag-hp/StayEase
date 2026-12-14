require("dotenv").config();
const mongoose = require("mongoose");

const Review = require("./models/Review");
const Hotel = require("./models/Hotel");
const User = require("./models/User");

async function seedReviews() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hotels = await Hotel.find();
    const users = await User.find();

    if (!hotels.length || !users.length) {
      throw new Error("Hotels or Users not found!");
    }

    const reviews = [
      { rating: 5, comment: "Excellent hotel and service!" },
      { rating: 4, comment: "Very comfortable stay." },
      { rating: 5, comment: "Amazing experience!" },
      { rating: 4, comment: "Clean rooms and friendly staff." },
      { rating: 5, comment: "Highly recommended!" }
    ];

    for (let i = 0; i < 5; i++) {
      await Review.updateOne(
        { hotel: hotels[i]._id, user: users[i]._id },
        {
          $set: {
            hotel: hotels[i]._id,
            user: users[i]._id,
            rating: reviews[i].rating,
            comment: reviews[i].comment
          }
        },
        { upsert: true }
      );
    }

    console.log("5 Reviews Added Successfully!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedReviews();