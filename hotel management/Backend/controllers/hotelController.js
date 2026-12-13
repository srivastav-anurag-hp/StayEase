const { hotels } = require("../data/store");

function getHotels(req, res) {
  const { city, maxPrice, minRating, sort } = req.query;

  let result = [...hotels];

  if (city) {
    const q = city.trim().toLowerCase();
    result = result.filter(
      (h) => h.city.toLowerCase().includes(q) || h.name.toLowerCase().includes(q)
    );
  }

  if (maxPrice) {
    result = result.filter((h) => h.pricePerNight <= Number(maxPrice));
  }

  if (minRating) {
    result = result.filter((h) => h.rating >= Number(minRating));
  }

  if (sort === "price_asc") {
    result.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (sort === "price_desc") {
    result.sort((a, b) => b.pricePerNight - a.pricePerNight);
  } else if (sort === "rating_desc") {
    result.sort((a, b) => b.rating - a.rating);
  }

  res.json(result);
}

function getHotelById(req, res) {
  const hotel = hotels.find((h) => h.id === req.params.id);
  if (!hotel) {
    return res.status(404).json({ message: "Hotel not found." });
  }
  res.json(hotel);
}

function createHotel(req, res) {
  const { name, city, address, pricePerNight, amenities, description, image } = req.body;

  if (!name || !city || !pricePerNight) {
    return res.status(400).json({ message: "Name, city, and pricePerNight are required." });
  }

  const suffix = Date.now().toString().slice(-4);
  const newHotel = {
    id: `htl-${suffix}`,
    name: name.trim(),
    city: city.trim(),
    address: address?.trim() || `${city.trim()} City Center`,
    rating: 4.0,
    pricePerNight: Number(pricePerNight),
    image:
      image ||
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
    amenities: Array.isArray(amenities) ? amenities : ["Wi-Fi", "Parking"],
    description: description || "Managed property listed through StayEase.",
    rooms: [
      {
        id: `rm-${suffix}`,
        type: "Standard Room",
        capacity: 2,
        price: Number(pricePerNight),
        available: 5,
      },
    ],
  };

  hotels.unshift(newHotel);
  res.status(201).json(newHotel);
}

function deleteHotel(req, res) {
  const index = hotels.findIndex((h) => h.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Hotel not found." });
  }
  const [removed] = hotels.splice(index, 1);
  res.json({ message: "Hotel removed.", hotel: removed });
}

module.exports = { getHotels, getHotelById, createHotel, deleteHotel };