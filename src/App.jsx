import { useState } from "react";
import BookingConfirmation from "./components/BookingConfirmation.jsx";
import BookingForm from "./components/BookingForm.jsx";
import HotelDetails from "./components/HotelDetails.jsx";
import HotelList from "./components/HotelList.jsx";
import MyBookings from "./components/MyBookings.jsx";
import Navbar from "./components/Navbar.jsx";
import { getDateOffset, getDateValidationError } from "./utils/dates.js";

// This function reads saved simulated bookings and reports invalid stored data.
function loadSavedBookings() {
  try {
    const savedBookings = localStorage.getItem("wanderstay-bookings");
    const parsedBookings = savedBookings ? JSON.parse(savedBookings) : [];
    if (Array.isArray(parsedBookings)) {
      return parsedBookings;
    }
    console.error("Saved bookings were not a list.");
  } catch (error) {
    console.error("Could not read saved bookings.", error);
  }
  return [];
}

// This function creates the eight-character part of a demo reference.
function createBookingReference() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let referenceCode = "";
  for (let index = 0; index < 8; index += 1) {
    referenceCode += characters[Math.floor(Math.random() * characters.length)];
  }
  return `WS-${referenceCode}`;
}

// This function saves the updated list and shows a message if browser storage fails.
function saveBookings(bookings, setStorageMessage, errorMessage) {
  try {
    localStorage.setItem("wanderstay-bookings", JSON.stringify(bookings));
    setStorageMessage("");
  } catch (error) {
    console.error("Could not update saved simulated bookings.", error);
    setStorageMessage(errorMessage);
  }
}

// This component displays the selected details, booking form or confirmation.
function BookingDialogs({
  selectedHotel,
  bookingHotel,
  confirmedBooking,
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
          key={bookingHotel.id}
          hotel={bookingHotel}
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
  const [checkIn, setCheckIn] = useState(getDateOffset(0));
  const [checkOut, setCheckOut] = useState(getDateOffset(1));
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingHotel, setBookingHotel] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [bookings, setBookings] = useState(loadSavedBookings);
  const [storageMessage, setStorageMessage] = useState("");
  const todayDate = getDateOffset();
  const dateValidationError = getDateValidationError(checkIn, checkOut);

  // This handler updates the shared check-in or check-out value.
  const handleDateChange = (event) => {
    const { name, value } = event.target;
    if (name === "checkIn") {
      setCheckIn(value);
    } else {
      setCheckOut(value);
    }
  };

  // This handler returns the dates to today and the following day.
  const handleResetDates = () => {
    setCheckIn(getDateOffset(0));
    setCheckOut(getDateOffset(1));
  };

  // This handler opens the booking form after closing hotel details.
  const handleOpenBooking = (hotel) => {
    setSelectedHotel(null);
    setBookingHotel(hotel);
  };

  // This handler saves a booking locally and opens its generated confirmation.
  const handleConfirmBooking = (bookingDetails) => {
    const booking = { ...bookingDetails, reference: createBookingReference() };
    const nextBookings = [...bookings, booking];
    setBookings(nextBookings);
    setBookingHotel(null);
    setConfirmedBooking(booking);
    saveBookings(
      nextBookings,
      setStorageMessage,
      "This booking is shown for this session, but could not be saved in this browser.",
    );
  };

  // This handler removes a simulated booking from the list and localStorage.
  const handleCancelBooking = (reference) => {
    const nextBookings = bookings.filter(
      (booking) => booking.reference !== reference,
    );
    setBookings(nextBookings);
    saveBookings(
      nextBookings,
      setStorageMessage,
      "The booking was removed for this session, but browser storage could not be updated.",
    );
  };

  // These handlers close the active dialog without changing saved bookings.
  const handleCloseDetails = () => setSelectedHotel(null);
  const handleCloseBooking = () => setBookingHotel(null);
  const handleCloseConfirmation = () => setConfirmedBooking(null);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#stays">
        Skip to hotel stays
      </a>
      <Navbar bookingCount={bookings.length} />
      <main>
        <HotelList
          checkIn={checkIn}
          checkOut={checkOut}
          todayDate={todayDate}
          dateValidationError={dateValidationError}
          onDateChange={handleDateChange}
          onResetDates={handleResetDates}
          onOpenDetails={setSelectedHotel}
          onBook={handleOpenBooking}
        />
        <MyBookings bookings={bookings} onCancel={handleCancelBooking} />
      </main>
      <footer className="site-footer">
        <a className="brand" href="#home">
          Wanderstay
        </a>
        <p>Discover thoughtfully chosen places to stay.</p>
        <p className="simulation-notice">
          Simulated bookings only. No real reservations or inventory are involved.
        </p>
      </footer>
      <BookingDialogs
        selectedHotel={selectedHotel}
        bookingHotel={bookingHotel}
        confirmedBooking={confirmedBooking}
        checkIn={checkIn}
        checkOut={checkOut}
        todayDate={todayDate}
        dateValidationError={dateValidationError}
        onDateChange={handleDateChange}
        onBook={handleOpenBooking}
        onCloseDetails={handleCloseDetails}
        onCloseBooking={handleCloseBooking}
        onConfirm={handleConfirmBooking}
        onCloseConfirmation={handleCloseConfirmation}
      />
      {storageMessage && (
        <p className="storage-message" role="alert" aria-live="assertive">
          {storageMessage}
        </p>
      )}
    </div>
  );
}

export default App;
