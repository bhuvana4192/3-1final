// src/pages/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ cartItemsCount, toggleCart, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      if (onLogout) {
        onLogout();
      }
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">
      <div className="logo-area">
        <img src="/image.jpg" alt="The Homely Spoon Logo" />
        <div className="brand-text">
          <h1>The Homely Spoon</h1>
          <p>Homemade food, made with love.</p>
        </div>
      </div>
      
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/register-cook">Register Cook</Link></li>
        <li>
          <button 
            onClick={toggleCart} 
            style={{ 
              cursor: "pointer",
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold"
            }}
          >
            🛒 Cart ({cartItemsCount})
          </button>
        </li>
        
        {user && user.name ? (
          <>
            <li style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "10px",
              color: "white",
              fontWeight: "bold"
            }}>
              👤 Hi, {user.name}
            </li>
            <li>
              <button
                onClick={handleLogout}
                style={{
                  cursor: "pointer",
                  background: "#5444ffff",
                  border: "none",
                  color: "white",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  fontWeight: "bold"
                }}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li><Link to="/login">Login</Link></li>
        )}
      </ul>
    </nav>
  );
}