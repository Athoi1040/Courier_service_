import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">CourierService</Link>
      
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
      </div>

      <div className={`nav-links ${isOpen ? "active" : ""}`}>
        <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
        {user && (
          <>
            <Link to="/customer/book" className="nav-link" onClick={() => setIsOpen(false)}>Book Parcel</Link>
            <Link to="/customer/parcels" className="nav-link" onClick={() => setIsOpen(false)}>My Parcels</Link>
            <Link to="/customer/track" className="nav-link" onClick={() => setIsOpen(false)}>Track</Link>
          </>
        )}
        {!user ? (
          <>
            <Link to="/login" className="nav-link login-btn" onClick={() => setIsOpen(false)}>Login</Link>
            <Link to="/register" className="nav-link register-btn" onClick={() => setIsOpen(false)}>Register</Link>
          </>
        ) : (
          <button className="nav-link logout-btn" onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;