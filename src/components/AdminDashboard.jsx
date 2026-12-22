import { useState } from "react";
import HotelEditor from "./HotelEditor.jsx";
import { formatRupees } from "../utils/format.js";

function AdminDashboard({
  hotels,
  bookings,
  users,
  currentUser,
  onSaveHotel,
  onDeleteHotel,
  onUserUpdate,
}) {
  const [isAddingHotel, setIsAddingHotel] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [hotelToDelete, setHotelToDelete] = useState(null);
  const visibleHotels =
    currentUser.role === "admin"
      ? hotels
      : hotels.filter(
          (hotel) => hotel.sellerEmail === currentUser.email,
        );
  const availableRooms = visibleHotels.reduce(
    (total, hotel) => total + Number(hotel.availableRooms || 0),
    0,
  );

  const handleSaveHotel = (hotel) => {
    onSaveHotel(hotel);
    setIsAddingHotel(false);
    setEditingHotel(null);
  };

  const handleDeleteConfirm = () => {
    if (!hotelToDelete) return;
    onDeleteHotel(hotelToDelete.id);
    setHotelToDelete(null);
  };

  return (
    <main className="admin-page section-container">
      <header className="page-heading">
        <p className="eyebrow">Account management</p>
        <h1>Stay dashboard</h1>
      </header>
      <section className="dashboard-stats" aria-label="Stay summary">
        <article className="dashboard-stat">
          <strong>{visibleHotels.length}</strong>
          <span>Stays listed</span>
        </article>
        <article className="dashboard-stat">
          <strong>{availableRooms}</strong>
          <span>Rooms in listing data</span>
        </article>
        <article className="dashboard-stat">
          <strong>{bookings.length}</strong>
          <span>Saved booking simulations</span>
        </article>
      </section>

      <section className="admin-section" aria-labelledby="hotel-management-heading">
        <div className="section-heading admin-section-heading">
          <div>
            <p className="eyebrow">Property data</p>
            <h2 id="hotel-management-heading">Manage stays</h2>
          </div>
          {!isAddingHotel && !editingHotel && (
            <button
              className="button button-primary"
              type="button"
              onClick={() => setIsAddingHotel(true)}
            >
              Add stay
            </button>
          )}
        </div>
        {isAddingHotel && (
          <HotelEditor
            onSave={handleSaveHotel}
            onCancel={() => setIsAddingHotel(false)}
          />
        )}
        {editingHotel && (
          <HotelEditor
            key={editingHotel.id}
            hotel={editingHotel}
            onSave={handleSaveHotel}
            onCancel={() => setEditingHotel(null)}
          />
        )}
        {hotelToDelete && (
          <div className="delete-confirmation" role="alert">
            <p>Remove {hotelToDelete.name} from the stays list?</p>
            <button
              className="button button-outline"
              type="button"
              onClick={() => setHotelToDelete(null)}
            >
              Keep stay
            </button>
            <button
              className="button button-danger"
              type="button"
              onClick={handleDeleteConfirm}
            >
              Remove stay
            </button>
          </div>
        )}
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Stay</th>
                <th scope="col">City</th>
                <th scope="col">Price / night</th>
                <th scope="col">Rooms</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleHotels.map((hotel) => (
                <tr key={hotel.id}>
                  <td>{hotel.name}</td>
                  <td>{hotel.city}</td>
                  <td>{formatRupees(hotel.pricePerNight)}</td>
                  <td>{hotel.availableRooms}</td>
                  <td className="table-actions">
                    <button
                      className="button button-outline"
                      type="button"
                      onClick={() => {
                        setIsAddingHotel(false);
                        setEditingHotel(hotel);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="button button-danger"
                      type="button"
                      onClick={() => setHotelToDelete(hotel)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {currentUser.role === "admin" && (
      <section className="admin-section" aria-labelledby="account-management-heading">
        <div className="section-heading admin-section-heading">
          <div>
            <p className="eyebrow">People</p>
            <h2 id="account-management-heading">Manage accounts</h2>
          </div>
          <p>{users.length} accounts</p>
        </div>
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isCurrentUser = user.email === currentUser.email;
                return (
                  <tr key={user.email}>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        aria-label={`Role for ${user.email}`}
                        value={user.role}
                        disabled={isCurrentUser}
                        onChange={(event) =>
                          onUserUpdate(user.email, { role: event.target.value })
                        }
                      >
                        <option value="guest">Guest</option>
                        <option value="seller">Seller</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="button button-outline"
                        type="button"
                        disabled={isCurrentUser}
                        onClick={() =>
                          onUserUpdate(user.email, {
                            status: user.status === "Active" ? "Inactive" : "Active",
                          })
                        }
                      >
                        {user.status}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      )}
    </main>
  );
}

export default AdminDashboard;
