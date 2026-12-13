const express = require("express");
const {
  getHotels,
  getHotelById,
  createHotel,
  deleteHotel,
} = require("../controllers/hotelController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", getHotels);
router.get("/:id", getHotelById);
router.post("/", protect, authorizeRoles("Admin"), createHotel);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteHotel);

module.exports = router;