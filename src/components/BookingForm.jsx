import { useState } from "react";
import { calculateBookingPrice } from "../utils/pricing.js";
import { getStayNights } from "../utils/dates.js";
import BookingSummary from "./BookingSummary.jsx";

// This component keeps a field label and its own validation message together.
function BookingField({
  id,
  label,
  name,
  value,
  onChange,
  type = "text",
  error,
  options,
  min,
  max,
  placeholder,
  inputMode,
  maxLength,
  invalid = false,
  additionalDescriptionId,
}) {
  const errorMessageId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorMessageId, additionalDescriptionId].filter(Boolean).join(" ") ||
    undefined;
  const fieldIsInvalid = Boolean(invalid || error);

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          aria-invalid={fieldIsInvalid}
          aria-describedby={describedBy}
        >
          {/* Room choices come from the selected hotel's room list. */}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          min={min}
          max={max}
          maxLength={maxLength}
          inputMode={inputMode}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={fieldIsInvalid}
          aria-describedby={describedBy}
        />
      )}
      {error && (
        <p
          id={errorMessageId}
          className="field-error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
}

// This component displays all booking inputs and their validation feedback.
function BookingInputs({
  hotel,
  formValues,
  fieldErrors,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  bookingIsUnavailable,
  onInputChange,
  onDateChange,
}) {
  return (
    <>
      <BookingField
        id="guest-name"
        label="Guest name"
        name="guestName"
        value={formValues.guestName}
        onChange={onInputChange}
        error={fieldErrors.guestName}
      />
      <BookingField
        id="guest-email"
        label="Email"
        name="email"
        type="email"
        value={formValues.email}
        onChange={onInputChange}
        error={fieldErrors.email}
      />
      <BookingField
        id="guest-phone"
        label="Phone (10 digits)"
        name="phone"
        type="tel"
        inputMode="numeric"
        maxLength="10"
        value={formValues.phone}
        onChange={onInputChange}
        error={fieldErrors.phone}
      />
      <BookingField
        id="booking-guests"
        label="Number of guests"
        name="numberOfGuests"
        type="number"
        min="1"
        max={hotel.maxGuests}
        value={formValues.numberOfGuests}
        onChange={onInputChange}
        error={fieldErrors.numberOfGuests}
      />
      <BookingField
        id="booking-room"
        label="Room type"
        name="roomType"
        value={formValues.roomType}
        onChange={onInputChange}
        options={hotel.roomTypes}
      />
      <BookingField
        id="booking-coupon"
        label="Coupon code"
        name="couponCode"
        value={formValues.couponCode}
        onChange={onInputChange}
        placeholder="Try WELCOME10"
      />
      <BookingField
        id="booking-check-in"
        label="Check-in"
        name="checkIn"
        type="date"
        min={todayDate}
        value={checkIn}
        onChange={onDateChange}
        invalid={Boolean(dateValidationError)}
        additionalDescriptionId={
          dateValidationError ? "booking-date-error" : undefined
        }
      />
      <BookingField
        id="booking-check-out"
        label="Check-out"
        name="checkOut"
        type="date"
        min={checkIn || todayDate}
        value={checkOut}
        onChange={onDateChange}
        invalid={Boolean(dateValidationError)}
        additionalDescriptionId={
          dateValidationError ? "booking-date-error" : undefined
        }
      />
      {dateValidationError && (
        <p
          id="booking-date-error"
          className="field-error"
          role="alert"
          aria-live="polite"
        >
          {dateValidationError}
        </p>
      )}
      {bookingIsUnavailable && (
        <p className="field-error" role="alert" aria-live="polite">
          This hotel cannot be booked in the simulation.
        </p>
      )}
    </>
  );
}

// This component provides a consistent dialog frame for the booking form.
function BookingDialog({ hotel, onClose, children }) {
  return (
    <div className="modal-layer">
      <section
        className="booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-form-title"
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close booking form"
          onClick={onClose}
        >
          ×
        </button>
        <p className="eyebrow">Plan your stay</p>
        <h2 id="booking-form-title">{hotel.name}</h2>
        <p className="simulation-notice">
          Simulated booking, no real reservation is made.
        </p>
        {children}
      </section>
    </div>
  );
}

function BookingForm({
  hotel,
  currentUser,
  checkIn,
  checkOut,
  todayDate,
  dateValidationError,
  onDateChange,
  onClose,
  onConfirm,
}) {
  const [formValues, setFormValues] = useState({
    guestName: currentUser?.fullName || "",
    email: currentUser?.email || "",
    phone: "",
    numberOfGuests: "1",
    roomType: hotel.roomTypes[0],
    couponCode: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const nights = getStayNights(checkIn, checkOut);
  const safeNights = dateValidationError ? 0 : Math.max(0, nights);
  const price = calculateBookingPrice(
    hotel.pricePerNight,
    formValues.roomType,
    safeNights,
    formValues.couponCode,
  );
  const bookingIsUnavailable = !hotel.isAvailable || hotel.availableRooms === 0;
  const cannotSubmit =
    Boolean(dateValidationError) || bookingIsUnavailable || nights < 1;

  // This handler updates the matching value in the form state.
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  // This function validates fields before it creates a simulated booking.
  const handleSubmit = (event) => {
    event.preventDefault();
    const phoneIsTenDigits = /^\d{10}$/.test(formValues.phone.trim());
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formValues.email.trim(),
    );
    const guestCount = Number(formValues.numberOfGuests);
    const nextErrors = {
      guestName: formValues.guestName.trim() ? "" : "Enter the guest name.",
      email: emailIsValid ? "" : "Enter a valid email address.",
      phone: phoneIsTenDigits ? "" : "Enter a 10-digit phone number.",
      numberOfGuests:
        guestCount >= 1 && guestCount <= hotel.maxGuests
          ? ""
          : `Choose between 1 and ${hotel.maxGuests} guests.`,
    };

    setFieldErrors(nextErrors);
    if (cannotSubmit || Object.values(nextErrors).some((error) => error)) {
      return;
    }

    onConfirm({
      hotel,
      guestName: formValues.guestName.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      numberOfGuests: guestCount,
      roomType: formValues.roomType,
      couponCode: formValues.couponCode.trim().toUpperCase(),
      checkIn,
      checkOut,
      nights,
      ...price,
    });
  };

  return (
    <BookingDialog hotel={hotel} onClose={onClose}>
      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <BookingInputs
          hotel={hotel}
          formValues={formValues}
          fieldErrors={fieldErrors}
          checkIn={checkIn}
          checkOut={checkOut}
          todayDate={todayDate}
          dateValidationError={dateValidationError}
          bookingIsUnavailable={bookingIsUnavailable}
          onInputChange={handleInputChange}
          onDateChange={onDateChange}
        />
        <BookingSummary
          hotel={hotel}
          roomType={formValues.roomType}
          nights={safeNights}
          couponCode={formValues.couponCode}
          price={price}
        />
        <div className="booking-form-actions">
          <button className="button button-outline" type="button" onClick={onClose}>
            Go back
          </button>
          <button
            className="button button-primary"
            type="submit"
            disabled={cannotSubmit}
          >
            Confirm simulated booking
          </button>
        </div>
      </form>
    </BookingDialog>
  );
}

export default BookingForm;
