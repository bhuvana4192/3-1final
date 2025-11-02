// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from '../config';  // ADD THIS LINE
import "./Login.css";

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isSignup ? "/register" : "/login";
      const payload = isSignup 
        ? formData 
        : { email: formData.email, password: formData.password };

      const res = await fetch(`${API_URL}/api/auth${endpoint}`, {  // UPDATED THIS LINE
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // Save user data to localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(data));

      alert(isSignup ? "Account created successfully!" : "Login successful!");
      
      // Call onLogin to update App.jsx state
      if (onLogin) {
        onLogin(data);
      }

      navigate("/");
    } catch (err) {
      alert("Server error. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="container">
        <h2>{isSignup ? "Sign Up" : "Login"} to The Homely Spoon</h2>
        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                required
                onChange={handleChange}
              />
            </>
          )}
          
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            required
            onChange={handleChange}
          />
          
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            required
            onChange={handleChange}
          />

          {isSignup && (
            <>
              <label>Phone (Optional)</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              
              <label>Address (Optional)</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </>
          )}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Please wait..." : (isSignup ? "Sign Up" : "Login")}
          </button>
        </form>
        
        <div className="toggle">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <a href="#" onClick={(e) => { e.preventDefault(); setIsSignup(!isSignup); }}>
            {isSignup ? "Login" : "Sign up"}
          </a>
        </div>
      </div>
    </div>
  );
}