import { useState } from "react";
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
import { DEFAULT_USERS, INITIAL_HOTELS } from "./services/api";
import "./App.css";

export default function App() {
  const [hotels, setHotels] = useState(INITIAL_HOTELS);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState(DEFAULT_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchParams, setSearchParams] = useState({
    city: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  const handleLogin = (user) => setCurrentUser(user);

  const handleRegister = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });
  };

  const handleLogout = () => setCurrentUser(null);

  const handleCreateBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "Cancelled" } : b))
    );
  };

  const handleAddHotel = (newHotel) => {
    setHotels((prev) => [newHotel, ...prev]);
  };

  const handleDeleteHotel = (hotelId) => {
    setHotels((prev) => prev.filter((h) => h.id !== hotelId));
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        <main className="main-content">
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
            <Route path="/login" element={<Login users={users} onLogin={handleLogin} />} />
            <Route
              path="/register"
              element={<Register users={users} onRegister={handleRegister} />}
            />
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
              element={<MyBookings bookings={bookings} onCancelBooking={handleCancelBooking} />}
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
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}