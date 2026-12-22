import { useState } from "react";
import {
  Link,
  Route,
  Routes,
} from "react-router-dom";
import AccountPage from "./components/AccountPage.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import BookingConfirmation from "./components/BookingConfirmation.jsx";
import BookingForm from "./components/BookingForm.jsx";
import HotelDetails from "./components/HotelDetails.jsx";
import HotelList from "./components/HotelList.jsx";
import MyBookings from "./components/MyBookings.jsx";
import Navbar from "./components/Navbar.jsx";
import ProfilePage from "./components/ProfilePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import UserDashboard from "./components/UserDashboard.jsx";
import hotelsData from "./data/hotels.js";
import {
  loadStoredArray,
  loadStoredText,
  removeStoredValue,
  saveStoredValue,
} from "./utils/localStorage.js";
import { getDateOffset, getDateValidationError } from "./utils/dates.js";

function isValidHotel(hotel) {
  return (
    hotel !== null &&
    typeof hotel === "object" &&
    Number.isInteger(hotel.id) &&
    typeof hotel.name === "string" &&
    typeof hotel.city === "string" &&
    typeof hotel.location === "string" &&
    Number.isFinite(hotel.pricePerNight) &&
    Number.isFinite(hotel.rating) &&
    Number.isInteger(hotel.maxGuests) &&
    hotel.maxGuests > 0 &&
    Number.isInteger(hotel.availableRooms) &&
    hotel.availableRooms >= 0 &&
    Array.isArray(hotel.amenities) &&
    Array.isArray(hotel.roomTypes)
  );
}

function isValidUser(user) {
  return (
    user !== null &&
    typeof user === "object" &&
    typeof user.fullName === "string" &&
    typeof user.email === "string" &&
    typeof user.password === "string" &&
    ["admin", "seller", "guest"].includes(user.role) &&
    ["Active", "Inactive"].includes(user.status)
  );
}

function isValidBooking(booking) {
  return (
    booking !== null &&
    typeof booking === "object" &&
    typeof booking.reference === "string" &&
    booking.hotel !== null &&
    typeof booking.hotel === "object" &&
    typeof booking.email === "string"
  );
}

function loadHotels() {
  return loadStoredArray("wanderstay-hotels", hotelsData, isValidHotel).map(
    (hotel) => ({
      ...hotel,
      featured: Boolean(hotel.featured),
      isAvailable: hotel.isAvailable !== false,
    }),
  );
}

function createBookingReference() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let referenceCode = "";
  for (let index = 0; index < 8; index += 1) {
    referenceCode += characters[Math.floor(Math.random() * characters.length)];
  }
  return `WS-${referenceCode}`;
}

function saveArray(key, values, setStorageMessage, errorMessage) {
  const saved = saveStoredValue(key, JSON.stringify(values));
  setStorageMessage(saved ? "" : errorMessage);
  return saved;
}

function BookingDialogs({
  selectedHotel,
  bookingHotel,
  confirmedBooking,
  currentUser,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  onDateChange,
  onBook,
  onCloseDetails,
  onCloseBooking,
  onConfirm,
  onCloseConfirmation,
}) {
  return (
    <>
      {selectedHotel && (
        <HotelDetails
          hotel={selectedHotel}
          onClose={onCloseDetails}
          onBook={onBook}
        />
      )}
      {bookingHotel && (
        <BookingForm
          key={`${bookingHotel.id}-${currentUser?.email || "guest"}`}
          hotel={bookingHotel}
          currentUser={currentUser}
          checkIn={checkIn}
          checkOut={checkOut}
          todayDate={todayDate}
          dateValidationError={dateValidationError}
          onDateChange={onDateChange}
          onClose={onCloseBooking}
          onConfirm={onConfirm}
        />
      )}
      {confirmedBooking && (
        <BookingConfirmation
          booking={confirmedBooking}
          onClose={onCloseConfirmation}
        />
      )}
    </>
  );
}

function App() {
  const [hotels, setHotels] = useState(loadHotels);
  const [bookings, setBookings] = useState(() =>
    loadStoredArray("wanderstay-bookings", [], isValidBooking),
  );
  const [users, setUsers] = useState(() =>
    loadStoredArray("wanderstay-users", [], isValidUser),
  );
  const [activeUserEmail, setActiveUserEmail] = useState(() =>
    loadStoredText("wanderstay-current-user"),
  );
  const [theme, setTheme] = useState(() => {
    const savedTheme = loadStoredText("wanderstay-theme", "light");
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [storageMessage, setStorageMessage] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [checkIn, setCheckIn] = useState(getDateOffset(0));
  const [checkOut, setCheckOut] = useState(getDateOffset(1));
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingHotel, setBookingHotel] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const todayDate = getDateOffset();
  const dateValidationError = getDateValidationError(checkIn, checkOut);
  const currentUser = users.find(
    (user) =>
      user.email === activeUserEmail && user.status === "Active",
  );
  const userBookings = currentUser
    ? bookings
        .filter((booking) => {
          const bookingEmail = booking.accountEmail || booking.email;
          return bookingEmail.trim().toLowerCase() === currentUser.email;
        })
        .sort((first, second) =>
          (second.checkIn || "").localeCompare(first.checkIn || ""),
        )
    : [];

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    if (name === "checkIn") {
      setCheckIn(value);
    } else {
      setCheckOut(value);
    }
  };

  const handleResetDates = () => {
    setCheckIn(getDateOffset(0));
    setCheckOut(getDateOffset(1));
  };

  const handleRegister = (accountDetails) => {
    const emailExists = users.some(
      (user) => user.email === accountDetails.email,
    );
    if (emailExists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const account = {
      ...accountDetails,
      id: Date.now(),
      role: users.length === 0 ? "admin" : "guest",
      status: "Active",
    };
    const nextUsers = [...users, account];
    setUsers(nextUsers);
    saveArray(
      "wanderstay-users",
      nextUsers,
      setStorageMessage,
      "The account was created for this session, but could not be saved in this browser.",
    );
    setFeedbackMessage("Account created. Log in to continue.");
    return { success: true };
  };

  const handleLogin = ({ email, password }) => {
    const account = users.find(
      (user) => user.email === email && user.password === password,
    );
    if (!account) {
      return { success: false, message: "Invalid email or password." };
    }
    if (account.status !== "Active") {
      return { success: false, message: "This account is inactive." };
    }

    setActiveUserEmail(account.email);
    const saved = saveStoredValue("wanderstay-current-user", account.email);
    setStorageMessage(
      saved
        ? ""
        : "You are logged in for this session, but your sign-in could not be saved.",
    );
    setFeedbackMessage("You are logged in.");
    return { success: true };
  };

  const handleLogout = () => {
    setActiveUserEmail("");
    const removed = removeStoredValue("wanderstay-current-user");
    setStorageMessage(
      removed ? "" : "You are logged out for this session, but the saved sign-in could not be removed.",
    );
    setFeedbackMessage("You have been logged out.");
  };

  const handleThemeToggle = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    const saved = saveStoredValue("wanderstay-theme", nextTheme);
    setStorageMessage(
      saved ? "" : "The theme changed for this session, but could not be saved.",
    );
    setFeedbackMessage(`${nextTheme === "dark" ? "Dark" : "Light"} theme enabled.`);
  };

  const handleSaveHotel = (hotelDetails) => {
    const existingHotel = hotelDetails.id
      ? hotels.find((hotel) => hotel.id === hotelDetails.id)
      : null;
    const nextHotels = hotelDetails.id
      ? hotels.map((hotel) =>
          hotel.id === hotelDetails.id
            ? {
                ...hotelDetails,
                sellerEmail:
                  existingHotel?.sellerEmail || currentUser?.email,
              }
            : hotel,
        )
      : [
          ...hotels,
          {
            ...hotelDetails,
            sellerEmail: currentUser?.email,
            id: hotels.reduce(
              (highestId, hotel) => Math.max(highestId, hotel.id),
              0,
            ) + 1,
          },
        ];
    setHotels(nextHotels);
    saveArray(
      "wanderstay-hotels",
      nextHotels,
      setStorageMessage,
      "The stay was updated for this session, but could not be saved in this browser.",
    );
    setFeedbackMessage(
      hotelDetails.id ? "Stay updated." : "Stay added to the collection.",
    );
  };

  const handleDeleteHotel = (hotelId) => {
    const nextHotels = hotels.filter((hotel) => hotel.id !== hotelId);
    setHotels(nextHotels);
    saveArray(
      "wanderstay-hotels",
      nextHotels,
      setStorageMessage,
      "The stay was removed for this session, but could not be saved in this browser.",
    );
    setFeedbackMessage("Stay removed from the collection.");
  };

  const handleUserUpdate = (email, updates) => {
    if (email === currentUser?.email) {
      setFeedbackMessage("Your own account role and status cannot be changed here.");
      return;
    }
    const nextUsers = users.map((user) =>
      user.email === email ? { ...user, ...updates } : user,
    );
    setUsers(nextUsers);
    saveArray(
      "wanderstay-users",
      nextUsers,
      setStorageMessage,
      "The account was updated for this session, but could not be saved in this browser.",
    );
    setFeedbackMessage("Account updated.");
  };

  const handleConfirmBooking = (bookingDetails) => {
    const accountEmail = (
      currentUser?.email || bookingDetails.email
    ).trim().toLowerCase();
    const booking = {
      ...bookingDetails,
      accountEmail,
      reference: createBookingReference(),
    };
    const nextBookings = [...bookings, booking];
    setBookings(nextBookings);
    setBookingHotel(null);
    setConfirmedBooking(booking);
    saveArray(
      "wanderstay-bookings",
      nextBookings,
      setStorageMessage,
      "This booking is shown for this session, but could not be saved in this browser.",
    );
    setFeedbackMessage("Simulated booking created.");
  };

  const handleCancelBooking = (reference) => {
    const nextBookings = bookings.filter(
      (booking) => booking.reference !== reference,
    );
    setBookings(nextBookings);
    saveArray(
      "wanderstay-bookings",
      nextBookings,
      setStorageMessage,
      "The booking was removed for this session, but browser storage could not be updated.",
    );
    setFeedbackMessage("Booking removed.");
  };

  const handleOpenBooking = (hotel) => {
    setSelectedHotel(null);
    setBookingHotel(hotel);
  };

  return (
    <div className="app-shell" data-theme={theme}>
      <a className="skip-link" href="/#stays">
        Skip to hotel stays
      </a>
      <Navbar
        bookingCount={userBookings.length}
        currentUser={currentUser}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        onLogout={handleLogout}
      />
      {feedbackMessage && (
        <div className="feedback-message" role="status" aria-live="polite">
          <span>{feedbackMessage}</span>
          <button
            type="button"
            className="feedback-dismiss"
            aria-label="Dismiss message"
            onClick={() => setFeedbackMessage("")}
          >
            ×
          </button>
        </div>
      )}
      {storageMessage && (
        <p className="storage-message" role="alert" aria-live="assertive">
          {storageMessage}
        </p>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <HotelList
              hotels={hotels}
              checkIn={checkIn}
              checkOut={checkOut}
              todayDate={todayDate}
              dateValidationError={dateValidationError}
              onDateChange={handleDateChange}
              onResetDates={handleResetDates}
              onOpenDetails={setSelectedHotel}
              onBook={handleOpenBooking}
              onActionMessage={setFeedbackMessage}
            />
          }
        />
        <Route
          path="/login"
          element={
            <AccountPage
              mode="login"
              onLogin={handleLogin}
              onRegister={handleRegister}
            />
          }
        />
        <Route
          path="/register"
          element={
            <AccountPage
              mode="register"
              onLogin={handleLogin}
              onRegister={handleRegister}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={currentUser}>
              <UserDashboard user={currentUser} bookings={userBookings} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute user={currentUser}>
              <MyBookings
                bookings={userBookings}
                onCancel={handleCancelBooking}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={currentUser}>
              <ProfilePage user={currentUser} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute
              user={currentUser}
              allowedRoles={["admin", "seller"]}>
              <AdminDashboard
                hotels={hotels}
                bookings={bookings}
                users={users}
                currentUser={currentUser}
                onSaveHotel={handleSaveHotel}
                onDeleteHotel={handleDeleteHotel}
                onUserUpdate={handleUserUpdate}
              />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Link className="not-found-link" to="/">Return to stays</Link>} />
      </Routes>
      <footer className="site-footer">
        <Link className="brand" to="/">
          Wanderstay
        </Link>
        <p>Discover thoughtfully chosen places to stay.</p>
        <p className="simulation-notice">
          Simulated bookings only. No real reservations or inventory are involved.
        </p>
      </footer>
      <BookingDialogs
        selectedHotel={selectedHotel}
        bookingHotel={bookingHotel}
        confirmedBooking={confirmedBooking}
        currentUser={currentUser}
        checkIn={checkIn}
        checkOut={checkOut}
        todayDate={todayDate}
        dateValidationError={dateValidationError}
        onDateChange={handleDateChange}
        onBook={handleOpenBooking}
        onCloseDetails={() => setSelectedHotel(null)}
        onCloseBooking={() => setBookingHotel(null)}
        onConfirm={handleConfirmBooking}
        onCloseConfirmation={() => setConfirmedBooking(null)}
      />
    </div>
  );
}

export default App;
