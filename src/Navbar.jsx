import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import "./Dashboard.css";

function Navbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate("/");
  }

  return (
    <header className="navbar">
      <span className="brand">AuthApp</span>
      <button className="logout-btn" onClick={handleLogout}>
        Log Out
      </button>
    </header>
  );
}

export default Navbar;