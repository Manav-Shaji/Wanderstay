const MILLISECONDS_PER_DAY = 1000 * 60 * 60 * 24;

// This function returns a local calendar date in the format required by date inputs.
export function getDateOffset(offsetInDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetInDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// This function calculates whole nights between valid date strings.
export function getStayNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) {
    return 0;
  }

  const nights = Math.ceil(
    (new Date(checkOut) - new Date(checkIn)) / MILLISECONDS_PER_DAY,
  );
  return Number.isFinite(nights) && nights > 0 ? nights : 0;
}

// This function explains why a selected check-in and check-out range is invalid.
export function getDateValidationError(checkIn, checkOut) {
  if (!checkIn || !checkOut) {
    return "Choose both check-in and check-out dates.";
  }

  if (checkIn < getDateOffset()) {
    return "Check-in cannot be in the past.";
  }

  if (checkOut <= checkIn) {
    return "Check-out must be after check-in.";
  }

  return "";
}
