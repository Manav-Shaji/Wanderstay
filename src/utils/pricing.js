export const SIMULATED_ROOM_MULTIPLIERS = {
  Standard: 1.0,
  Deluxe: 1.25,
  Executive: 1.4,
  Suite: 1.6,
  Cottage: 1.3,
  Cabin: 1.3,
  Family: 1.35,
  Heritage: 1.5,
  Tent: 1.1,
  Villa: 1.0,
};

// This function calculates the simulated room price, coupon discount, fee and total.
export function calculateBookingPrice(
  pricePerNight,
  roomType,
  nights,
  couponCode = "",
) {
  const roomMultiplier = SIMULATED_ROOM_MULTIPLIERS[roomType] || 1;
  const base = Math.round(pricePerNight * roomMultiplier * nights);
  const normalizedCoupon = couponCode.trim().toUpperCase();
  let couponIsValid = true;
  let discount = 0;

  // A known coupon reduces the base price before the simulated fee is calculated.
  if (normalizedCoupon === "WELCOME10") {
    discount = Math.round(base * 0.1);
  } else if (normalizedCoupon === "KERALA500") {
    discount = Math.min(500, base);
  } else if (normalizedCoupon === "STAY15") {
    discount = Math.round(base * 0.15);
  } else if (normalizedCoupon) {
    couponIsValid = false;
  }

  const taxable = Math.max(0, base - discount);
  const tax = Math.round(taxable * 0.12);
  const total = Math.round(taxable + tax);

  return {
    roomMultiplier,
    base,
    discount,
    taxable,
    tax,
    total,
    couponIsValid,
  };
}
