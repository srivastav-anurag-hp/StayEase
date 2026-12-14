require("dotenv").config();
const mongoose = require("mongoose");

const Hotel = require("./models/Hotel");
const Room = require("./models/Room");

async function seedRooms() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    const hotels = await Hotel.find();

    if (hotels.length === 0) {
      throw new Error("No hotels found!");
    }

    const roomTypes = [
      { type: "Single", price: 1500, capacity: 1 },
      { type: "Double", price: 2500, capacity: 2 },
      { type: "Deluxe", price: 4000, capacity: 3 },
      { type: "Suite", price: 6000, capacity: 4 },
      { type: "Double", price: 2800, capacity: 2 }
    ];

    let count = 0;

    for (const hotel of hotels) {
      for (let i = 0; i < roomTypes.length; i++) {
        const room = roomTypes[i];

        await Room.updateOne(
          {
            hotel: hotel._id,
            roomNumber: `10${i + 1}`
          },
          {
            $set: {
              hotel: hotel._id,
              roomNumber: `10${i + 1}`,
              roomType: room.type,
              price: room.price,
              capacity: room.capacity,
              isAvailable: true,
              description: `${room.type} room with comfortable facilities`
            }
          },
          { upsert: true }
        );

        count++;
      }
    }

    console.log(`${count} Rooms Added Successfully!`);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedRooms();