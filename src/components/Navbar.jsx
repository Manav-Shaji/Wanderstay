function Navbar({ bookingCount }) {
  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            W
          </span>
          <span>Wanderstay</span>
        </a>
        <div className="nav-links">
          <a href="#stays">Discover stays</a>
          <a href="#my-bookings">My bookings ({bookingCount})</a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
