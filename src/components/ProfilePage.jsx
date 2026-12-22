import { useNavigate } from "react-router-dom";

function ProfilePage({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/", { replace: true });
  };

  return (
    <main className="account-page section-container">
      <section className="account-panel">
        <p className="eyebrow">Your account</p>
        <h1>{user.fullName}</h1>
        <dl className="profile-details">
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{user.role === "admin" ? "Administrator" : "Guest"}</dd>
          </div>
        </dl>
        <button className="button button-outline" type="button" onClick={handleLogout}>
          Log out
        </button>
      </section>
    </main>
  );
}

export default ProfilePage;
