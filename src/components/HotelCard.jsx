import { formatRupees } from "../utils/format.js";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23efe5f0'/%3E%3Ctext x='400' y='260' text-anchor='middle' fill='%235a465c' font-family='Arial' font-size='28'%3EImage unavailable%3C/text%3E%3C/svg%3E";

function HotelCard({
  hotel,
  isFavorite,
  onToggleFavorite,
  onOpenDetails,
  onBook,
}) {
  // This fallback keeps a broken external photo from leaving an empty card.
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_IMAGE;
  };

  // This handler changes the favourite state for this hotel's id.
  const handleFavoriteClick = () => {
    onToggleFavorite(hotel.id);
  };

  // This handler opens the booking form for this hotel.
  const handleBookClick = () => {
    onBook(hotel);
  };

  // This handler opens the details view for the card's hotel.
  const handleDetailsClick = () => {
    onOpenDetails(hotel);
  };

  return (
    <article className="hotel-card">
      <div className="hotel-image-wrap">
        <img
          src={hotel.image}
          alt={`${hotel.name} in ${hotel.city}`}
          loading="lazy"
          onError={handleImageError}
        />
        <button
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          type="button"
          aria-label={`${isFavorite ? "Remove" : "Add"} ${hotel.name} ${
            isFavorite ? "from" : "to"
          } favourites`}
          aria-pressed={isFavorite}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
        <span className="category-label">{hotel.category}</span>
      </div>
      <div className="hotel-card-content">
        <div className="hotel-card-heading">
          <div>
            <h3>{hotel.name}</h3>
            <p className="hotel-location">
              {hotel.city} <span aria-hidden="true">·</span> {hotel.location}
            </p>
          </div>
          <span className="rating-label" aria-label={`Rated ${hotel.rating} out of 5`}>
            ★ {hotel.rating}
          </span>
        </div>
        <div className="amenity-labels" aria-label="Amenities">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span className="amenity-label" key={amenity}>
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="amenity-label">+{hotel.amenities.length - 3}</span>
          )}
        </div>
        <div className="hotel-card-bottom">
          <p className="hotel-price">
            <strong>{formatRupees(hotel.pricePerNight)}</strong>
            <span> / night</span>
          </p>
          <span className="review-count">{hotel.reviewCount} reviews</span>
        </div>
        <div className="hotel-card-actions">
          <button
            className="button button-outline"
            type="button"
            onClick={handleDetailsClick}
          >
            View details
          </button>
          <button
            className="button button-primary"
            type="button"
            disabled={!hotel.isAvailable || hotel.availableRooms === 0}
            onClick={handleBookClick}
          >
            {hotel.isAvailable && hotel.availableRooms > 0
              ? "Choose stay"
              : "Unavailable"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;
