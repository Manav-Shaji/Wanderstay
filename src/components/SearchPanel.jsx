function SearchPanel({
  search,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  filtersOpen,
  onChange,
  onDateChange,
  onToggleFilters,
}) {
  const dateErrorId = dateValidationError ? "search-date-error" : undefined;

  return (
    <section className="search-panel" aria-label="Search destinations and dates">
      <div className="search-input-wrap">
        <label htmlFor="destination-search">Where would you like to go?</label>
        <input
          id="destination-search"
          name="search"
          type="search"
          value={search}
          onChange={onChange}
          placeholder="Search a city or area"
        />
      </div>
      <div className="date-input-wrap">
        <label htmlFor="listing-check-in">Check-in</label>
        <input
          id="listing-check-in"
          name="checkIn"
          type="date"
          min={todayDate}
          value={checkIn}
          onChange={onDateChange}
          aria-invalid={Boolean(dateValidationError)}
          aria-describedby={dateErrorId}
        />
      </div>
      <div className="date-input-wrap">
        <label htmlFor="listing-check-out">Check-out</label>
        <input
          id="listing-check-out"
          name="checkOut"
          type="date"
          min={checkIn || todayDate}
          value={checkOut}
          onChange={onDateChange}
          aria-invalid={Boolean(dateValidationError)}
          aria-describedby={dateErrorId}
        />
      </div>
      <button
        className="filter-toggle"
        type="button"
        aria-expanded={filtersOpen}
        aria-controls="hotel-filters"
        onClick={onToggleFilters}
      >
        {filtersOpen ? "Close filters" : "Filters"}
      </button>
      {dateValidationError && (
        <p
          id={dateErrorId}
          className="field-error search-date-error"
          role="alert"
          aria-live="polite"
        >
          {dateValidationError}
        </p>
      )}
    </section>
  );
}

export default SearchPanel;
