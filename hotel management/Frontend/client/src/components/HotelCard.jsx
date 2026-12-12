import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  return (
    <article className="hotel-card">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="hotel-card-img"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "https://placehold.co/800x500/e4e4e7/52525b?text=StayEase";
        }}
      />
      <div className="hotel-card-body">
        <div className="hotel-card-top">
          <div>
            <h3 className="hotel-card-title">{hotel.name}</h3>
            <p className="hotel-card-city">{hotel.city}</p>
          </div>
          <span className="rating-badge" aria-label={`Rated ${hotel.rating} out of 5`}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {hotel.rating.toFixed(1)}
          </span>
        </div>

        <div className="amenity-tags">
          {hotel.amenities.slice(0, 3).map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>

        <div className="hotel-card-footer">
          <div className="price-text">
            <strong>INR {hotel.pricePerNight.toLocaleString("en-IN")}</strong>{" "}
            <span>/ night</span>
          </div>
          <Link to={`/hotels/${hotel.id}`} className="btn btn-secondary btn-sm">
            View Rooms
          </Link>
        </div>
      </div>
    </article>
  );
}