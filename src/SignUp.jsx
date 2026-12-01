import { useState } from "react";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { Country, State } from "country-state-city";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";
import { friendlyError } from "./authErrors";
import toast from "react-hot-toast";

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${Number(day)}/${Number(month)}/${year}`;
}

const countries = Country.getAllCountries();

function SignUp() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    state: "",
    country: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const selectedCountry = countries.find((c) => c.name === form.country);
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry.isoCode)
    : [];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSignUp(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await setDoc(doc(db, "users", result.user.uid), {
        firstName: form.firstName,
        lastName: form.lastName,
        dateOfBirth: formatDate(form.dateOfBirth),
        state: form.state,
        country: form.country,
        email: form.email,
      });

      await signOut(auth);
      toast.success("Account created. Please log in.");
      navigate("/");
    } catch (error) {
      toast.error(friendlyError(error));
    }
  }

  return (
    <div className="page">
      <form className="card" onSubmit={handleSignUp}>
        <h2>Sign Up</h2>

        <div className="fields">
          <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} />
          <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} />
          <input className="full" name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} />
          <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />

          <select
            name="country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value, state: "" })}
          >
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c.isoCode} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            className="full"
            name="state"
            value={form.state}
            onChange={handleChange}
            disabled={!selectedCountry}
          >
            <option value="">Select state</option>
            {states.map((s) => (
              <option key={s.isoCode} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
          <input name="confirmPassword" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} />
        </div>

        <button type="submit">Sign Up</button>
        <p className="login-text">
          Already have an account? <Link to="/">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default SignUp;