import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "./firebase";
import Navbar from "./Navbar";
import "./Dashboard.css";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("Loading...");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/");
        return;
      }
      try {
        const snapshot = await getDoc(doc(db, "users", user.uid));
        if (snapshot.exists()) {
          setProfile(snapshot.data());
        } else {
          setMessage("No profile details found.");
        }
      } catch (error) {
        setMessage(error.message);
      }
    });

    return unsubscribe;
  }, [navigate]);

  return (
    <div className="dash">
      <Navbar />

      <main className="dash-main">
        {profile ? (
          <>
            <section className="profile-card">
              <div className="avatar">
                {profile.firstName.charAt(0).toUpperCase()}
                {profile.lastName.charAt(0).toUpperCase()}
              </div>

              <div className="profile-info">
                <p className="welcome">Welcome back</p>
                <h1>
                  {profile.firstName} {profile.lastName}
                </h1>
                <p className="email">{profile.email}</p>
              </div>

              <Link className="edit-btn" to="/edit-profile">
                Edit
              </Link>
            </section>

            <section className="info-grid">
              <div className="info-tile">
                <span className="info-label">Date of birth</span>
                <span className="info-value">{profile.dateOfBirth}</span>
              </div>
              <div className="info-tile">
                <span className="info-label">State</span>
                <span className="info-value">{profile.state}</span>
              </div>
              <div className="info-tile">
                <span className="info-label">Country</span>
                <span className="info-value">{profile.country}</span>
              </div>
            </section>
          </>
        ) : (
          <p className="dash-message">{message}</p>
        )}
      </main>
    </div>
  );
}

export default Dashboard;