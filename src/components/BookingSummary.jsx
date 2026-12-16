import { formatRupees } from "../utils/format.js";

function BookingSummary({ hotel, roomType, nights, couponCode, price }) {
  const hasCoupon = couponCode.trim().length > 0;

  return (
    <aside className="booking-summary" aria-label="Booking price summary">
      <h3>Price summary</h3>
      <p>
        {formatRupees(hotel.pricePerNight)} × {price.roomMultiplier} room
        multiplier × {nights} {nights === 1 ? "night" : "nights"} ({roomType})
        <strong>{formatRupees(price.base)}</strong>
      </p>
      {hasCoupon && (
        <p className={price.couponIsValid ? "coupon-valid" : "coupon-invalid"}>
          {price.couponIsValid
            ? `Coupon ${couponCode.trim().toUpperCase()} applied`
            : "That coupon code is not valid."}
        </p>
      )}
      <p>
        Discount
        <strong>-{formatRupees(price.discount)}</strong>
      </p>
      <p>
        Amount before tax
        <strong>{formatRupees(price.taxable)}</strong>
      </p>
      <p>
        Simulated tax and fee (12%)
        <strong>{formatRupees(price.tax)}</strong>
      </p>
      <p className="booking-total">
        Simulated total
        <strong>{formatRupees(price.total)}</strong>
      </p>
      <p className="simulation-notice">
        Simulated booking, no real reservation is made.
      </p>
    </aside>
  );
}

export default BookingSummary;
