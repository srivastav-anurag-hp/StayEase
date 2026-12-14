const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({

    hotel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hotel",
        required: true
    },

    roomNumber: {
        type: String,
        required: true,
        trim: true
    },

    roomType: {
        type: String,
        required: true,
        enum: ["Single", "Double", "Deluxe", "Suite"]
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    capacity: {
        type: Number,
        required: true,
        min: 1
    },

    isAvailable: {
        type: Boolean,
        default: true
    },

    description: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

// Indexes
roomSchema.index({ hotel: 1 });
roomSchema.index({ roomType: 1 });

module.exports = mongoose.model("Room", roomSchema);