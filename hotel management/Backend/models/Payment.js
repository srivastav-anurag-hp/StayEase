const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

    booking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    paymentMethod: {
        type: String,
        enum: ["UPI", "Card", "Net Banking", "Cash"],
        required: true
    },

    transactionId: {
        type: String,
        unique: true,
        sparse: true
    },

    status: {
        type: String,
        enum: ["pending", "completed", "failed", "refunded"],
        default: "pending"
    }

}, {
    timestamps: true
});

paymentSchema.index({ booking: 1 });

module.exports = mongoose.model("Payment", paymentSchema);