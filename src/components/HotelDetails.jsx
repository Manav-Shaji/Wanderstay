import { formatRupees } from "../utils/format.js";

function HotelDetails({ hotel, onClose, onBook }) {
  // This handler opens the booking form with the hotel shown in this detail view.
  const handleBookClick = () => {
    onBook(hotel);
  };

  return (
    <div className="modal-layer">
      <section
        className="detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hotel-details-title"
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close hotel details"
          onClick={onClose}
        >
          ×
        </button>
        <img
          className="detail-image"
          src={hotel.image}
          alt={`${hotel.name} in ${hotel.city}`}
        />
        <div className="detail-content">
          <p className="eyebrow">{hotel.category}</p>
          <h2 id="hotel-details-title">{hotel.name}</h2>
          <p className="hotel-location">
            {hotel.city} · {hotel.location}
          </p>
          <p className="detail-rating">★ {hotel.rating} · {hotel.reviewCount} reviews</p>
          <p>{hotel.description}</p>
          <p>
            <strong>From {formatRupees(hotel.pricePerNight)} per night</strong>
          </p>
          <p>Guest capacity: up to {hotel.maxGuests}</p>
          <p>
            {hotel.isAvailable && hotel.availableRooms > 0
              ? "Shown as available for this simulation."
              : "This stay is unavailable in the simulation."}
          </p>
          <h3>Amenities</h3>
          <div className="amenity-labels">
            {hotel.amenities.map((amenity) => (
              <span className="amenity-label" key={amenity}>
                {amenity}
              </span>
            ))}
          </div>
          <h3>Room types</h3>
          <p>{hotel.roomTypes.join(", ")}</p>
          <button
            className="button button-primary"
            type="button"
            disabled={!hotel.isAvailable || hotel.availableRooms === 0}
            onClick={handleBookClick}
          >
            Choose this stay
          </button>
        </div>
      </section>
    </div>
  );
}

export default HotelDetails;
