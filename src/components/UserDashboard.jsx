import { Link } from "react-router-dom";
import { formatRupees } from "../utils/format.js";

function UserDashboard({ user, bookings }) {
  const totalSpent = bookings.reduce(
    (total, booking) => total + Number(booking.total || 0),
    0,
  );
  const recentBookings = bookings.slice(0, 3);

  return (
    <main className="account-page section-container">
      <header className="page-heading">
        <p className="eyebrow">Welcome back</p>
        <h1>{user.fullName}</h1>
      </header>
      <section className="dashboard-stats" aria-label="Booking summary">
        <article className="dashboard-stat">
          <strong>{bookings.length}</strong>
          <span>Total bookings</span>
        </article>
        <article className="dashboard-stat">
          <strong>{formatRupees(totalSpent)}</strong>
          <span>Simulated total</span>
        </article>
      </section>
      <section className="dashboard-recent">
        <div className="section-heading">
          <h2>Recent bookings</h2>
          <Link to="/bookings">View all bookings</Link>
        </div>
        {recentBookings.length === 0 ? (
          <p className="no-bookings">Your bookings will appear here.</p>
        ) : (
          <div className="booking-list">
            {recentBookings.map((booking) => (
              <article className="saved-booking" key={booking.reference}>
                <div>
                  <p className="eyebrow">{booking.reference}</p>
                  <h3>{booking.hotel.name}</h3>
                  <p>{booking.checkIn} to {booking.checkOut}</p>
                </div>
                <strong>{formatRupees(booking.total)}</strong>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default UserDashboard;
