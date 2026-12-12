import { Link, useNavigate, useParams } from "react-router-dom";

export default function HotelDetails({ hotels }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = hotels.find((h) => h.id === id);

  if (!hotel) {
    return (
      <div className="empty-state">
        <p className="empty-msg">Hotel not found.</p>
        <Link to="/" className="btn btn-secondary">
          Back to Hotels
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="back-link">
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
        Back to listings
      </Link>

      <div className="details-hero">
        <img
          src={hotel.image}
          alt={hotel.name}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/800x500/e4e4e7/52525b?text=StayEase";
          }}
        />
        <div className="details-info">
          <div className="details-top">
            <span className="hotel-card-city">{hotel.city}</span>
            <span className="rating-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {hotel.rating.toFixed(1)}
            </span>
          </div>
          <h1>{hotel.name}</h1>
          <p className="hotel-card-city">{hotel.address}</p>
          <p className="details-desc">{hotel.description}</p>
          <div className="amenity-tags details-amenities">
            {hotel.amenities.map((a) => (
              <span key={a} className="tag">
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      <h2 className="section-heading">Select a Room</h2>
      <div className="room-list">
        {hotel.rooms.map((room) => (
          <div key={room.id} className="room-row">
            <div>
              <h4>{room.type}</h4>
              <p className="room-meta">
                Up to {room.capacity} guests &middot; {room.available} available
              </p>
            </div>
            <div className="room-action">
              <div className="price-text">
                <strong>INR {room.price.toLocaleString("en-IN")}</strong> <span>/ night</span>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/book/${hotel.id}/${room.id}`)}
              >
                Book Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}