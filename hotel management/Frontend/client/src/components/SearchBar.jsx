export default function SearchBar({ searchParams, setSearchParams, onSearch }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number(value) : value,
    }));
  };

  return (
    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <div className="field">
        <label htmlFor="search-city">City or Hotel</label>
        <input
          id="search-city"
          name="city"
          className="input"
          type="text"
          placeholder="Gurugram, Jaipur, Shimla..."
          value={searchParams.city}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="search-checkin">Check-in</label>
        <input
          id="search-checkin"
          name="checkIn"
          className="input"
          type="date"
          value={searchParams.checkIn}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="search-checkout">Check-out</label>
        <input
          id="search-checkout"
          name="checkOut"
          className="input"
          type="date"
          value={searchParams.checkOut}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="search-guests">Guests</label>
        <select
          id="search-guests"
          name="guests"
          className="select"
          value={searchParams.guests}
          onChange={handleChange}
        >
          <option value={1}>1 Guest</option>
          <option value={2}>2 Guests</option>
          <option value={3}>3 Guests</option>
          <option value={4}>4 Guests</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
}