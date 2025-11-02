// src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Home from "./pages/HomePage";
import Login from "./pages/Login";
import RegisterCook from "./pages/RegisterCook";
import ChefsPage from "./pages/ChefsPage";
import Cart from "./pages/Cart";
import API_URL from './config';  // ADD THIS LINE

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cooks, setCooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  // Fetch all cooks
  useEffect(() => {
    const fetchCooks = async () => {
      try {
        const res = await fetch(`${API_URL}/api/cooks`);  // UPDATED
        const data = await res.json();
        setCooks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCooks();
  }, []);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const addToCart = (cook) => {
    const cookWithId = { ...cook, cartId: Date.now() };
    setCartItems((prev) => [...prev, cookWithId]);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const registerCook = async (cookData) => {
    try {
      const payload = {
        ...cookData,
        price: Number(cookData.price),
        email: cookData.email.trim(),
        location: cookData.location.trim(),
        image: cookData.image || "",
      };

      const res = await fetch(`${API_URL}/api/cooks`, {  // UPDATED
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to register cook");

      const savedCook = await res.json();
      setCooks((prev) => [...prev, savedCook]);
      alert("Cook registered successfully!");  // ADDED SUCCESS MESSAGE
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    setCartItems([]);
  };

  // Protect routes — if not logged in, redirect to login
  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  // Normal app when logged in
  return (
    <Router>
      <Navbar 
        cartItemsCount={cartItems.length} 
        toggleCart={toggleCart}
        user={user}
        onLogout={handleLogout}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Navigate to="/" />} />
        <Route
          path="/register-cook"
          element={<RegisterCook onRegister={registerCook} />}
        />
        <Route
          path="/chefs"
          element={
            <ChefsPage
              cooks={cooks}
              loading={loading}
              onAddToCart={addToCart}
            />
          }
        />
      </Routes>

      {isCartOpen && (
        <Cart
          cartItems={cartItems}
          onClose={toggleCart}
          onRemove={removeFromCart}
        />
      )}
    </Router>
  );
}