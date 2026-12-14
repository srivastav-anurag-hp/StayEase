require("dotenv").config();
const mongoose = require("mongoose");

const Booking = require("./models/Booking");
const Hotel = require("./models/Hotel");
const Room = require("./models/Room");
const User = require("./models/User");

async function seedBookings() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    const users = await User.find();
    const hotels = await Hotel.find();

    if (!users.length || !hotels.length) {
      throw new Error("Users or Hotels collection is empty!");
    }

    const rooms = await Room.find();

    const bookings = [];

    for (let i = 0; i < Math.min(users.length, hotels.length); i++) {
      const hotel = hotels[i];
      const room = rooms.find(
        r => r.hotel.toString() === hotel._id.toString()
      );

      const checkIn = new Date("2027-01-10");
      const checkOut = new Date("2027-01-13");

      bookings.push({
        user: users[i]._id,
        hotel: hotel._id,
        room: room ? room._id : undefined,
        checkIn,
        checkOut,
        guests: 2,
        totalPrice: room ? room.price * 3 : hotel.price * 3,
        status: "confirmed"
      });
    }

    for (const booking of bookings) {
      await Booking.updateOne(
        {
          user: booking.user,
          hotel: booking.hotel,
          checkIn: booking.checkIn
        },
        { $set: booking },
        { upsert: true }
      );
    }

    console.log(`${bookings.length} Bookings Added Successfully!`);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedBookings();
