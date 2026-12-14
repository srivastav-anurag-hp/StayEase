const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    image: {
      type: String,
      default: ""
    },

    amenities: {
      type: [String],
      default: []
    },

    facilities: {
      type: [String],
      default: []
    },

    available: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes
hotelSchema.index({ city: 1 });
hotelSchema.index({ price: 1 });
hotelSchema.index({ rating: -1 });

module.exports = mongoose.model("Hotel", hotelSchema);