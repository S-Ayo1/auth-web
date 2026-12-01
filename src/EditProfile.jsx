import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { Country, State } from "country-state-city";
import { auth, db } from "./firebase";
import Navbar from "./Navbar";
import "./Dashboard.css";

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${Number(day)}/${Number(month)}/${year}`;
}

function toInputDate(savedDate) {
  const [day, month, year] = savedDate.split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

const countries = Country.getAllCountries();

function EditProfile() {
  const [form, setForm] = useState(null);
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
          const data = snapshot.data();
          setForm({
            ...data,
            dateOfBirth: data.dateOfBirth ? toInputDate(data.dateOfBirth) : "",
          });
          setMessage("");
        } else {
          setMessage("No profile details found.");
        }
      } catch (error) {
        setMessage(error.message);
      }
    });

    return unsubscribe;
  }, [navigate]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      await updateDoc(doc(db, "users", auth.currentUser.uid), {
        firstName: form.firstName,
        lastName: form.lastName,
        dateOfBirth: formatDate(form.dateOfBirth),
        state: form.state,
        country: form.country,
      });
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!form) {
    return (
      <div className="dash">
        <Navbar />
        <main className="dash-main">
          <p className="dash-message">{message}</p>
        </main>
      </div>
    );
  }

  const selectedCountry = countries.find((c) => c.name === form.country);
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry.isoCode)
    : [];

  return (
    <div className="dash">
      <Navbar />

      <main className="dash-main">
        <form className="edit-panel" onSubmit={handleSave}>
          <h1>Edit Profile</h1>
          <p className="edit-subtitle">Update your details below.</p>

          <div className="edit-grid">
            <label className="field">
              <span>First name</span>
              <input name="firstName" value={form.firstName} onChange={handleChange} required />
            </label>

            <label className="field">
              <span>Last name</span>
              <input name="lastName" value={form.lastName} onChange={handleChange} required />
            </label>

            <label className="field field-wide">
              <span>Email (cannot be changed)</span>
              <input value={form.email} disabled />
            </label>

            <label className="field">
              <span>Date of birth</span>
              <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} required />
            </label>

            <label className="field">
              <span>Country</span>
              <select
                name="country"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value, state: "" })}
                required
              >
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c.isoCode} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="field field-wide">
              <span>State</span>
              <select
                name="state"
                value={form.state}
                onChange={handleChange}
                disabled={!selectedCountry}
                required
              >
                <option value="">Select state</option>
                {states.map((s) => (
                  <option key={s.isoCode} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-actions">
            <button className="save-btn" type="submit">
              Save Changes
            </button>
            <Link className="cancel-btn" to="/dashboard">
              Cancel
            </Link>
          </div>

          <p className="form-message">{message}</p>
        </form>
      </main>
    </div>
  );
}

export default EditProfile;