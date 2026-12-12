import { Link } from "react-router-dom";

export default function MyBookings({ bookings, onCancelBooking }) {
  return (
    <div>
      <div className="results-header">
        <h1 className="page-title no-margin">My Bookings</h1>
        <Link to="/" className="btn btn-secondary btn-sm">
          Book Another Stay
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p className="empty-msg">You do not have any bookings yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse Hotels
          </Link>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Hotel</th>
                <th>Room</th>
                <th>Dates</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>
                    <strong>{b.hotelName}</strong>
                    <div className="hotel-card-city">{b.city}</div>
                  </td>
                  <td>{b.roomType}</td>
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
                  <td>
                    {b.status === "Confirmed" ? (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onCancelBooking(b.id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="hotel-card-city">Cancelled</span>
                    )}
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