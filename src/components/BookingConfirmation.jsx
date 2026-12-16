import { formatRupees } from "../utils/format.js";

function BookingConfirmation({ booking, onClose }) {
  return (
    <div className="modal-layer">
      <section
        className="confirmation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
      >
        <p className="eyebrow">All set for your demo</p>
        <h2 id="confirmation-title">Simulated booking complete</h2>
        <p>
          Reference: <strong>{booking.reference}</strong>
        </p>
        <p>
          {booking.hotel.name} · {booking.nights}{" "}
          {booking.nights === 1 ? "night" : "nights"} · {booking.roomType}
        </p>
        <p>Total: {formatRupees(booking.total)}</p>
        <p className="simulation-notice">
          Simulated booking, no real reservation is made.
        </p>
        <button className="button button-primary" type="button" onClick={onClose}>
          Back to stays
        </button>
      </section>
    </div>
  );
}

export default BookingConfirmation;
