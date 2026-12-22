import { useState } from "react";

function getInitialValues(hotel) {
  if (!hotel) {
    return {
      name: "",
      city: "",
      location: "",
      pricePerNight: "",
      rating: "4.0",
      reviewCount: "0",
      category: "Hotel",
      amenities: "Wi-Fi",
      roomTypes: "Standard",
      maxGuests: "2",
      availableRooms: "1",
      description: "",
      image: "",
      isAvailable: true,
      featured: false,
    };
  }

  return {
    ...hotel,
    pricePerNight: String(hotel.pricePerNight),
    rating: String(hotel.rating),
    reviewCount: String(hotel.reviewCount),
    maxGuests: String(hotel.maxGuests),
    availableRooms: String(hotel.availableRooms),
    amenities: hotel.amenities.join(", "),
    roomTypes: hotel.roomTypes.join(", "),
  };
}

function HotelEditor({ hotel, onSave, onCancel }) {
  const [values, setValues] = useState(() => getInitialValues(hotel));
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setValues({
      ...values,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const price = Number(values.pricePerNight);
    const rating = Number(values.rating);
    const reviewCount = Number(values.reviewCount);
    const maxGuests = Number(values.maxGuests);
    const availableRooms = Number(values.availableRooms);
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = "Enter a stay name.";
    if (!values.city.trim()) nextErrors.city = "Enter a city.";
    if (!values.location.trim()) nextErrors.location = "Enter an area.";
    if (!values.category.trim()) nextErrors.category = "Enter a category.";
    if (!Number.isFinite(price) || price <= 0) {
      nextErrors.pricePerNight = "Enter a price greater than zero.";
    }
    if (
      values.rating.trim() === "" ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 5
    ) {
      nextErrors.rating = "Enter a rating from 0 to 5.";
    }
    if (
      values.reviewCount.trim() === "" ||
      !Number.isInteger(reviewCount) ||
      reviewCount < 0
    ) {
      nextErrors.reviewCount = "Enter zero or a positive whole number.";
    }
    if (!Number.isInteger(maxGuests) || maxGuests < 1) {
      nextErrors.maxGuests = "Allow at least one guest.";
    }
    if (
      values.availableRooms.trim() === "" ||
      !Number.isInteger(availableRooms) ||
      availableRooms < 0
    ) {
      nextErrors.availableRooms = "Enter zero or a positive whole number.";
    }
    try {
      const imageUrl = new URL(values.image);
      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        nextErrors.image = "Use an HTTP or HTTPS image URL.";
      }
    } catch {
      nextErrors.image = "Enter a valid image URL.";
    }
    if (!values.roomTypes.trim()) {
      nextErrors.roomTypes = "Enter at least one room type.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSave({
      ...values,
      id: hotel?.id,
      name: values.name.trim(),
      city: values.city.trim(),
      location: values.location.trim(),
      category: values.category.trim(),
      pricePerNight: price,
      rating,
      reviewCount,
      maxGuests,
      availableRooms,
      amenities: values.amenities
        .split(",")
        .map((amenity) => amenity.trim())
        .filter(Boolean),
      roomTypes: values.roomTypes
        .split(",")
        .map((roomType) => roomType.trim())
        .filter(Boolean),
      description: values.description.trim(),
      image: values.image.trim(),
    });
  };

  const textFields = [
    ["name", "Stay name"],
    ["city", "City"],
    ["location", "Area"],
    ["category", "Category"],
    ["pricePerNight", "Price per night", "number"],
    ["rating", "Rating (0-5)", "number"],
    ["reviewCount", "Review count", "number"],
    ["maxGuests", "Maximum guests", "number"],
    ["availableRooms", "Available rooms", "number"],
    ["amenities", "Amenities (comma separated)"],
    ["roomTypes", "Room types (comma separated)"],
    ["image", "Image URL"],
  ];

  return (
    <form className="hotel-editor" onSubmit={handleSubmit} noValidate>
      <h2>{hotel ? "Edit stay" : "Add a stay"}</h2>
      <div className="editor-grid">
        {textFields.map(([name, label, type = "text"]) => (
          <div className="form-field" key={name}>
            <label htmlFor={`hotel-${name}`}>{label}</label>
            <input
              id={`hotel-${name}`}
              name={name}
              type={type}
              min={type === "number" ? "0" : undefined}
              step={name === "rating" ? "0.1" : undefined}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `hotel-${name}-error` : undefined}
            />
            {errors[name] && (
              <p id={`hotel-${name}-error`} className="field-error" role="alert">
                {errors[name]}
              </p>
            )}
          </div>
        ))}
        <div className="form-field editor-description">
          <label htmlFor="hotel-description">Description</label>
          <textarea
            id="hotel-description"
            name="description"
            rows="3"
            value={values.description}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="editor-checkboxes">
        <label>
          <input
            name="isAvailable"
            type="checkbox"
            checked={values.isAvailable}
            onChange={handleChange}
          />
          Available for simulated bookings
        </label>
        <label>
          <input
            name="featured"
            type="checkbox"
            checked={values.featured}
            onChange={handleChange}
          />
          Show as a featured stay
        </label>
      </div>
      <div className="editor-actions">
        <button className="button button-outline" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="button button-primary" type="submit">
          {hotel ? "Save changes" : "Add stay"}
        </button>
      </div>
    </form>
  );
}

export default HotelEditor;
