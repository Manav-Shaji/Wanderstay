const RATING_OPTIONS = [
  { value: "0", label: "Any rating" },
  { value: "4", label: "4.0+" },
  { value: "4.5", label: "4.5+" },
  { value: "4.7", label: "4.7+" },
];
const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6].map((guestCount) => ({
  value: String(guestCount),
  label: `${guestCount} ${guestCount === 1 ? "guest" : "guests"}`,
}));
const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating-high", label: "Rating: High to Low" },
  { value: "rating-low", label: "Rating: Low to High" },
  { value: "name", label: "Name: A to Z" },
];
const PRICE_FIELDS = [
  { id: "minimum-price", label: "Minimum price per night", name: "minimumPrice" },
  { id: "maximum-price", label: "Maximum price per night", name: "maximumPrice" },
];

function FilterPanel({
  filters,
  categories,
  amenities,
  priceRangeError,
  isOpen,
  onChange,
  onReset,
}) {
  // These choices are built from the current hotel data and filter values.
  const selectFields = [
    ["category-filter", "Category", "category", filters.category, categories],
    [
      "rating-filter",
      "Minimum rating",
      "minimumRating",
      filters.minimumRating,
      RATING_OPTIONS,
    ],
    ["amenity-filter", "Amenity", "amenity", filters.amenity, amenities],
    ["guest-filter", "Guests", "guestCount", filters.guestCount, GUEST_OPTIONS],
    ["sort-hotels", "Sort by", "sortBy", filters.sortBy, SORT_OPTIONS],
  ];

  return (
    <section
      id="hotel-filters"
      className={`filter-panel${isOpen ? " is-open" : ""}`}
      aria-label="Hotel filters"
    >
      {/* Each select uses a label and options that match its current value. */}
      {selectFields.map(([id, label, name, value, options]) => (
        <div className="filter-field" key={name}>
          <label htmlFor={id}>{label}</label>
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
          >
            {options.map((option) => {
              const optionValue =
                typeof option === "string" ? option : option.value;
              const optionLabel =
                typeof option === "string" ? option : option.label;
              return (
                <option key={optionValue} value={optionValue}>
                  {optionLabel}
                </option>
              );
            })}
          </select>
        </div>
      ))}
      {/* The two price inputs share one layout and keep empty values available. */}
      {PRICE_FIELDS.map((field) => (
        <div className="filter-field" key={field.name}>
          <label htmlFor={field.id}>{field.label}</label>
          <input
            id={field.id}
            name={field.name}
            type="number"
            min="0"
            value={filters[field.name]}
            onChange={onChange}
            placeholder={field.name === "minimumPrice" ? "₹ Min" : "₹ Max"}
            aria-invalid={Boolean(priceRangeError)}
            aria-describedby={priceRangeError ? "price-range-error" : undefined}
          />
        </div>
      ))}
      <label className="favorite-filter">
        <input
          name="showFavoritesOnly"
          type="checkbox"
          checked={filters.showFavoritesOnly}
          onChange={onChange}
        />
        <span>Show favourites only</span>
      </label>
      {priceRangeError && (
        <p
          id="price-range-error"
          className="field-error filter-error"
          role="alert"
          aria-live="polite"
        >
          {priceRangeError}
        </p>
      )}
      <button
        className="text-button reset-filters"
        type="button"
        onClick={onReset}
      >
        Reset all filters
      </button>
    </section>
  );
}

export default FilterPanel;
