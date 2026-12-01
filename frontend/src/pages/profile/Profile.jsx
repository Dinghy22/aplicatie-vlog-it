import "./Profile.css";
import Navbar from "../../components/navbar/Navbar.jsx";
import grup2 from "../../assets/grup2.png"
export default function ProfilePage({ user, onLogout }) {
  return (
    <div className="profile-page">
      <Navbar user={user} onLogout={onLogout} />
      <img className="decor decor-profile" src = {grup2} alt = "" />
      <main className="profile-content">
        <section className="profile-card">
          <h1>Profilul meu</h1>
          <p>Email: {user.email}</p>
          <p>Nume: {user.name}</p>
          <p>Telefon: {user.phone}</p>

          
        </section>

        <section className="profile-vlogs">
          <div className="profile-vlogs-title">
            <button type="button" className="profile-create-post">
              Create Post
            </button>
            <h2>Vlogurile mele</h2>
          </div>
          

          {/* Aici vom adăuga lista postărilor */}
        </section>
      </main>
    </div>
  );
}
