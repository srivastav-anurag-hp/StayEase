import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HotelDetails from "./pages/HotelDetails";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import API from "./services/api";
import "./App.css";

export default function App() {
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loadingHotels, setLoadingHotels] = useState(true);
  const [apiError, setApiError] = useState("");
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("stayease_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [searchParams, setSearchParams] = useState({
    city: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  // 1. Load live hotels from Express backend on startup
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoadingHotels(true);
        const { data } = await API.get("/hotels");
        setHotels(data);
        setApiError("");
      } catch (err) {
        setApiError(
          "Could not connect to backend at http://localhost:5000. Make sure your server is running."
        );
        console.error("Failed to fetch hotels:", err);
      } finally {
        setLoadingHotels(false);
      }
    };

    fetchHotels();
  }, []);

  // 2. Load the signed-in user's bookings whenever currentUser changes
  useEffect(() => {
    const fetchMyBookings = async () => {
      if (!currentUser || !localStorage.getItem("stayease_token")) {
        setBookings([]);
        return;
      }
      try {
        const { data } = await API.get("/bookings/my");
        setBookings(data);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
      }
    };

    fetchMyBookings();
  }, [currentUser]);

  // 3. Auth handlers
  const handleLogin = (token, user) => {
    localStorage.setItem("stayease_token", token);
    localStorage.setItem("stayease_user", JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("stayease_token");
    localStorage.removeItem("stayease_user");
    setCurrentUser(null);
    setBookings([]);
  };

  // 4. Booking handlers
  const handleCreateBooking = async (bookingPayload) => {
    const { data } = await API.post("/bookings", bookingPayload);
    setBookings((prev) => [data, ...prev]);
    return data;
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await API.put(`/bookings/${bookingId}/cancel`);
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "Cancelled" } : b))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel booking.");
    }
  };

  // 5. Admin hotel handlers
  const handleAddHotel = async (hotelPayload) => {
    try {
      const { data } = await API.post("/hotels", hotelPayload);
      setHotels((prev) => [data, ...prev]);
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Please log in as an Admin to add a property."
      );
    }
  };

  const handleDeleteHotel = async (hotelId) => {
    try {
      await API.delete(`/hotels/${hotelId}`);
      setHotels((prev) => prev.filter((h) => h.id !== hotelId));
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Please log in as an Admin to remove a property."
      );
    }
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        <main className="main-content">
          {apiError && <div className="error-box">{apiError}</div>}
          {loadingHotels ? (
            <div className="empty-state">Loading hotels from server...</div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    hotels={hotels}
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                  />
                }
              />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/register" element={<Register onLogin={handleLogin} />} />
              <Route path="/hotels/:id" element={<HotelDetails hotels={hotels} />} />
              <Route
                path="/book/:hotelId/:roomId"
                element={
                  <Booking
                    hotels={hotels}
                    searchParams={searchParams}
                    currentUser={currentUser}
                    onCreateBooking={handleCreateBooking}
                  />
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <MyBookings
                    bookings={bookings}
                    onCancelBooking={handleCancelBooking}
                  />
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminDashboard
                    hotels={hotels}
                    bookings={bookings}
                    onAddHotel={handleAddHotel}
                    onDeleteHotel={handleDeleteHotel}
                  />
                }
              />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}