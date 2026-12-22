import { Link } from "react-router-dom";

function Navbar({
  bookingCount,
  currentUser,
  theme,
  onThemeToggle,
  onLogout,
}) {
  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            W
          </span>
          <span>Wanderstay</span>
        </Link>
        <div className="nav-links">
          <Link to="/#stays">Discover stays</Link>
          {currentUser ? (
            <>
              <Link to="/bookings">Bookings ({bookingCount})</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/profile">{currentUser.fullName}</Link>
              {["admin", "seller"].includes(currentUser.role) && (
                <Link to="/admin">Manage</Link>
              )}
              <button className="nav-action" type="button" onClick={onLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register">Register</Link>
            </>
          )}
          <button
            className="nav-action theme-toggle"
            type="button"
            aria-pressed={theme === "dark"}
            onClick={onThemeToggle}
          >
            {theme === "dark" ? "Light theme" : "Dark theme"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
