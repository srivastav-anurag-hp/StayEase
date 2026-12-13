const { hotels, bookings } = require("../data/store");

function getDashboard(req, res) {
  const confirmed = bookings.filter((b) => b.status === "Confirmed");
  const totalRevenue = confirmed.reduce((sum, b) => sum + b.totalAmount, 0);

  res.json({
    totalHotels: hotels.length,
    totalBookings: bookings.length,
    activeBookings: confirmed.length,
    totalRevenue,
    recentBookings: bookings.slice(0, 10),
  });
}

module.exports = { getDashboard };