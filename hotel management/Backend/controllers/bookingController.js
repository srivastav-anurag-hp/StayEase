const { hotels, bookings } = require("../data/store");

function createBooking(req, res) {
  const { hotelId, roomId, guestName, guestEmail, checkIn, checkOut, guests } = req.body;

  if (!hotelId || !roomId || !checkIn || !checkOut) {
    return res
      .status(400)
      .json({ message: "hotelId, roomId, checkIn, and checkOut are required." });
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

  if (Number.isNaN(nights) || nights <= 0) {
    return res.status(400).json({ message: "Check-out date must be after check-in date." });
  }

  const hotel = hotels.find((h) => h.id === hotelId);
  const room = hotel?.rooms.find((r) => r.id === roomId);

  if (!hotel || !room) {
    return res.status(404).json({ message: "Hotel or room not found." });
  }

  // Date-overlap check: existing.checkIn < newCheckOut AND existing.checkOut > newCheckIn
  const hasConflict = bookings.some(
    (b) =>
      b.roomId === roomId &&
      b.status === "Confirmed" &&
      new Date(b.checkIn) < end &&
      new Date(b.checkOut) > start
  );

  if (hasConflict) {
    return res
      .status(409)
      .json({ message: "This room is already booked for the selected dates." });
  }

  const subtotal = nights * room.price;
  const taxes = Math.round(subtotal * 0.12);
  const totalAmount = subtotal + taxes;

  const newBooking = {
    id: `BK-${Date.now().toString().slice(-6)}`,
    userId: req.user.id,
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    roomId: room.id,
    roomType: room.type,
    guestName: guestName || req.user.email,
    guestEmail: guestEmail || req.user.email,
    checkIn,
    checkOut,
    guests: Number(guests) || 1,
    nights,
    totalAmount,
    status: "Confirmed",
    createdAt: new Date().toISOString(),
  };

  bookings.unshift(newBooking);
  res.status(201).json(newBooking);
}

function getMyBookings(req, res) {
  const userBookings = bookings.filter((b) => b.userId === req.user.id);
  res.json(userBookings);
}

function cancelBooking(req, res) {
  const booking = bookings.find((b) => b.id === req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  if (booking.userId !== req.user.id && req.user.role !== "Admin") {
    return res.status(403).json({ message: "Not authorized to cancel this booking." });
  }

  booking.status = "Cancelled";
  res.json({ message: "Booking cancelled.", booking });
}

module.exports = { createBooking, getMyBookings, cancelBooking };