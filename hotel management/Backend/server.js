require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
    res.status(200).json({
        message: "StayEase API is running successfully!"
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

// Error Handler
app.use(errorHandler);

// Server Configuration
const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, HOST, () => {
            console.log("StayEase Backend Started!");
            console.log("Server running on port " + PORT);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();