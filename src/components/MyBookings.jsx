import { formatRupees } from "../utils/format.js";

// This component displays one saved simulation and handles its cancel button.
function SavedBooking({ booking, onCancel }) {
  // This handler removes only the booking shown in this article.
  const handleCancelClick = () => {
    onCancel(booking.reference);
  };

  return (
    <article className="saved-booking">
      <div>
        <p className="eyebrow">{booking.reference}</p>
        <h3>{booking.hotel.name}</h3>
        <p>
          {booking.checkIn} to {booking.checkOut} · {booking.numberOfGuests}{" "}
          {booking.numberOfGuests === 1 ? "guest" : "guests"}
        </p>
        <p>
          {booking.roomType} · {formatRupees(booking.total)}
        </p>
      </div>
      <button
        className="button button-outline"
        type="button"
        aria-label={`Cancel simulated booking ${booking.reference}`}
        onClick={handleCancelClick}
      >
        Cancel
      </button>
    </article>
  );
}

function MyBookings({ bookings, onCancel }) {
  return (
    <section className="my-bookings section-container" id="my-bookings">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Your saved plans</p>
          <h2>My bookings</h2>
        </div>
        <p>These are saved simulations, not hotel reservations.</p>
      </div>
      {bookings.length === 0 ? (
        <p className="no-bookings">Your simulated bookings will appear here.</p>
      ) : (
        <div className="booking-list">
          {/* Each saved simulation has its own cancel action. */}
          {bookings.map((booking) => (
            <SavedBooking
              key={booking.reference}
              booking={booking}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
      <p className="simulation-notice">
        Simulated booking, no real reservation is made.
      </p>
    </section>
  );
}

export default MyBookings;
