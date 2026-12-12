import { useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import HotelCard from "../components/HotelCard";
import { ALL_AMENITIES } from "../services/api";

export default function Home({ hotels, searchParams, setSearchParams }) {
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minRating, setMinRating] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sortBy, setSortBy] = useState("price_asc");
  const [appliedQuery, setAppliedQuery] = useState("");

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const filteredHotels = useMemo(() => {
    return hotels
      .filter((hotel) => {
        const query = appliedQuery.trim().toLowerCase();
        const matchesQuery =
          !query ||
          hotel.city.toLowerCase().includes(query) ||
          hotel.name.toLowerCase().includes(query);

        const matchesPrice = hotel.pricePerNight <= maxPrice;
        const matchesRating = hotel.rating >= minRating;
        const matchesAmenities = selectedAmenities.every((a) => hotel.amenities.includes(a));

        return matchesQuery && matchesPrice && matchesRating && matchesAmenities;
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return a.pricePerNight - b.pricePerNight;
        if (sortBy === "price_desc") return b.pricePerNight - a.pricePerNight;
        return b.rating - a.rating;
      });
  }, [hotels, appliedQuery, maxPrice, minRating, selectedAmenities, sortBy]);

  return (
    <div>
      <section className="hero">
        <h1>Find and book your stay</h1>
        <p>
          Search available properties by city, dates, and guest count. Compare room rates directly
          with no hidden markups.
        </p>
        <SearchBar
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          onSearch={() => setAppliedQuery(searchParams.city)}
        />
      </section>

      <div className="catalog-layout">
        <aside className="filter-panel" aria-label="Filters">
          <div className="field">
            <label htmlFor="maxPrice">
              Max Price: INR {Number(maxPrice).toLocaleString("en-IN")}
            </label>
            <input
              id="maxPrice"
              type="range"
              min="2000"
              max="10000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="minRating">Minimum Rating</label>
            <select
              id="minRating"
              className="select"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
            >
              <option value={0}>Any rating</option>
              <option value={4.0}>4.0 and above</option>
              <option value={4.5}>4.5 and above</option>
            </select>
          </div>

          <div>
            <h3 className="filter-heading">Facilities</h3>
            <div className="checkbox-list">
              {ALL_AMENITIES.map((amenity) => (
                <label key={amenity} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => toggleAmenity(amenity)}
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setMaxPrice(10000);
              setMinRating(0);
              setSelectedAmenities([]);
              setAppliedQuery("");
              setSearchParams((prev) => ({ ...prev, city: "" }));
            }}
          >
            Reset Filters
          </button>
        </aside>

        <section>
          <div className="results-header">
            <h2>
              {filteredHotels.length} {filteredHotels.length === 1 ? "property" : "properties"}{" "}
              available
            </h2>
            <div className="sort-row">
              <label htmlFor="sortBy" className="sort-label">
                Sort by
              </label>
              <select
                id="sortBy"
                className="select sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating_desc">Rating: High to Low</option>
              </select>
            </div>
          </div>

          {filteredHotels.length === 0 ? (
            <div className="empty-state">
              No properties match your current filters. Adjust your search or reset filters.
            </div>
          ) : (
            <div className="hotel-grid">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}