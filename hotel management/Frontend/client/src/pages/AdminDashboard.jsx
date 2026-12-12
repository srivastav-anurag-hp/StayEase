import { useState } from "react";

export default function AdminDashboard({ hotels, bookings, onAddHotel, onDeleteHotel }) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [pricePerNight, setPricePerNight] = useState("");
  const [address, setAddress] = useState("");

  const confirmedBookings = bookings.filter((b) => b.status === "Confirmed");
  const totalRevenue = confirmedBookings.reduce((sum, b) => sum + b.totalAmount, 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !pricePerNight) return;

    const suffix = String(Date.now()).slice(-4);
    onAddHotel({
      id: `htl-${suffix}`,
      name: name.trim(),
      city: city.trim(),
      address: address.trim() || `${city.trim()} City Center`,
      rating: 4.0,
      pricePerNight: Number(pricePerNight),
      image:
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
      amenities: ["Wi-Fi", "Parking"],
      description: "Managed property listed through the StayEase Admin Console.",
      rooms: [
        {
          id: `rm-${suffix}`,
          type: "Standard Room",
          capacity: 2,
          price: Number(pricePerNight),
          available: 5,
        },
      ],
    });

    setName("");
    setCity("");
    setPricePerNight("");
    setAddress("");
  };

  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Listed Properties</div>
          <div className="stat-value">{hotels.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Bookings</div>
          <div className="stat-value">{confirmedBookings.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Recorded Revenue</div>
          <div className="stat-value">INR {totalRevenue.toLocaleString("en-IN")}</div>
        </div>
      </div>

      <section className="card section-spacer">
        <h2 className="card-heading">Add Property</h2>
        <form onSubmit={handleAdd} className="form-grid">
          <div className="field">
            <label htmlFor="adminHotelName">Hotel Name</label>
            <input
              id="adminHotelName"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="adminCity">City</label>
            <input
              id="adminCity"
              className="input"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="adminAddress">Address</label>
            <input
              id="adminAddress"
              className="input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="adminPrice">Base Price per Night (INR)</label>
            <input
              id="adminPrice"
              type="number"
              min="500"
              className="input"
              value={pricePerNight}
              onChange={(e) => setPricePerNight(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary">
              Add Hotel
            </button>
          </div>
        </form>
      </section>

      <h2 className="section-heading">Manage Properties</h2>
      <div className="table-wrap section-spacer">
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>City</th>
              <th>Base Rate</th>
              <th>Rooms</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {hotels.map((h) => (
              <tr key={h.id}>
                <td>
                  <strong>{h.name}</strong>
                </td>
                <td>{h.city}</td>
                <td>INR {h.pricePerNight.toLocaleString("en-IN")}</td>
                <td>{h.rooms.length}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteHotel(h.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section-heading">All Bookings</h2>
      {bookings.length === 0 ? (
        <div className="empty-state">No reservations recorded yet.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Guest</th>
                <th>Hotel</th>
                <th>Dates</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>
                    {b.guestName}
                    <div className="hotel-card-city">{b.guestEmail}</div>
                  </td>
                  <td>{b.hotelName}</td>
                  <td>
                    {b.checkIn} to {b.checkOut}
                  </td>
                  <td>INR {b.totalAmount.toLocaleString("en-IN")}</td>
                  <td>
                    <span
                      className={`status-pill ${
                        b.status === "Confirmed" ? "status-confirmed" : "status-cancelled"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}