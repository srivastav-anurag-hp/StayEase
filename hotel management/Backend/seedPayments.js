require("dotenv").config();
const mongoose = require("mongoose");

const Payment = require("./models/Payment");
const Booking = require("./models/Booking");

async function seedPayments() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    const bookings = await Booking.find();

    if (!bookings.length) {
      throw new Error("No bookings found!");
    }

    for (const booking of bookings) {
      await Payment.updateOne(
        { booking: booking._id },
        {
          $set: {
            booking: booking._id,
            amount: booking.totalPrice,
            paymentMethod: "UPI",
            status: "completed",
            transactionId: `STAY${booking._id}`
          }
        },
        { upsert: true }
      );
    }

    console.log(`${bookings.length} Payments Added Successfully!`);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedPayments();