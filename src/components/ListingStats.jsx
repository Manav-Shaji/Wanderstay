function ListingStats({ totalHotels, visibleHotels }) {
  // The average uses only the hotels that match the current filters.
  const averageRating = visibleHotels.length
    ? (
        visibleHotels.reduce((total, hotel) => total + hotel.rating, 0) /
        visibleHotels.length
      ).toFixed(1)
    : "—";

  return (
    <div className="listing-stats" aria-live="polite">
      <p>
        <strong>{totalHotels}</strong>
        <span>Total stays</span>
      </p>
      <p>
        <strong>{visibleHotels.length}</strong>
        <span>Matching stays</span>
      </p>
      <p>
        <strong>{averageRating}</strong>
        <span>Average rating</span>
      </p>
    </div>
  );
}

export default ListingStats;
