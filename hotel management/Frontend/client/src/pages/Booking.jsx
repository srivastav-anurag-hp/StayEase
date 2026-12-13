import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Booking({ hotels, searchParams, currentUser, onCreateBooking }) {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();

  const hotel = hotels.find((h) => h.id === hotelId);
  const room = hotel?.rooms.find((r) => r.id === roomId);

  const [guestName, setGuestName] = useState(currentUser?.name || "");
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || "");
  const [checkIn, setCheckIn] = useState(searchParams.checkIn || "");
  const [checkOut, setCheckOut] = useState(searchParams.checkOut || "");
  const [guests, setGuests] = useState(searchParams.guests || 1);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!hotel || !room) {
    return (
      <div className="empty-state">
        <p className="empty-msg">Selected room was not found.</p>
        <Link to="/" className="btn btn-secondary">
          Return Home
        </Link>
      </div>
    );
  }

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const diff = new Date(checkOut) - new Date(checkIn);
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const nights = calculateNights();
  const subtotal = nights * room.price;
  const taxes = Math.round(subtotal * 0.12);
  const totalAmount = subtotal + taxes;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!currentUser) {
      setError("Please log in before confirming a booking.");
      return;
    }

    if (!guestName.trim() || !guestEmail.trim()) {
      setError("Please enter guest name and email address.");
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    try {
      setSubmitting(true);
      await onCreateBooking({
        hotelId: hotel.id,
        roomId: room.id,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
        checkIn,
        checkOut,
        guests: Number(guests),
      });
      navigate("/my-bookings");
    } catch (err) {
      setError(err.response?.data?.message || "Could not complete booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Link to={`/hotels/${hotel.id}`} className="back-link">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        Back to {hotel.name}
      </Link>

      <h1 className="page-title">Complete Your Booking</h1>

      <div className="booking-grid">
        <form className="card" onSubmit={handleSubmit}>
          <h2 className="card-heading">Guest Details</h2>

          {error && <div className="error-box">{error}</div>}

          <div className="form-grid">
            <div className="field">
              <label htmlFor="guestName">Full Name</label>
              <input
                id="guestName"
                className="input"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="guestEmail">Email Address</label>
              <input
                id="guestEmail"
                type="email"
                className="input"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="bkCheckIn">Check-in Date</label>
              <input
                id="bkCheckIn"
                type="date"
                className="input"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="bkCheckOut">Check-out Date</label>
              <input
                id="bkCheckOut"
                type="date"
                className="input"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="bkGuests">Guests</label>
              <select
                id="bkGuests"
                className="select"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary full-width submit-spacer"
            disabled={submitting}
          >
            {submitting ? "Confirming..." : "Confirm Booking"}
          </button>
        </form>

        <aside className="card">
          <h2 className="card-heading">Booking Summary</h2>
          <p className="summary-hotel">{hotel.name}</p>
          <p className="hotel-card-city summary-sub">
            {room.type} &middot; {hotel.city}
          </p>

          <div className="summary-line">
            <span>
              INR {room.price.toLocaleString("en-IN")} x {nights} night{nights === 1 ? "" : "s"}
            </span>
            <span>INR {subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-line">
            <span>Taxes (12% GST)</span>
            <span>INR {taxes.toLocaleString("en-IN")}</span>
          </div>
          <div className="summary-line total">
            <span>Total</span>
            <span>INR {totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}