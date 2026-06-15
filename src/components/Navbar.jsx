import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Ambil data user dari localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {
    username: "Guest",
    email: "guest@example.com",
  };

  const isActive = (path) => (location.pathname === path ? "active" : "");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button
          className="mobile-menu-btn"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          <i className={showMobileMenu ? "ri-close-line" : "ri-menu-line"}></i>
        </button>
        <Link to="/home" className="logo">
          <i className="ri-book-open-line"></i> <span>Smart Noted</span>
        </Link>
      </div>

      <ul className={`navbar ${showMobileMenu ? "mobile-show" : ""}`}>
        <li>
          <Link
            to="/home"
            className={isActive("/home")}
            onClick={() => setShowMobileMenu(false)}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard"
            className={isActive("/dashboard")}
            onClick={() => setShowMobileMenu(false)}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/calendar"
            className={isActive("/calendar")}
            onClick={() => setShowMobileMenu(false)}
          >
            Kalender
          </Link>
        </li>
        <li>
          <Link
            to="/cloud"
            className={isActive("/cloud")}
            onClick={() => setShowMobileMenu(false)}
          >
            Cloud
          </Link>
        </li>
        <li>
          <Link
            to="/collaboration"
            className={isActive("/collaboration")}
            onClick={() => setShowMobileMenu(false)}
          >
            Kolaborasi
          </Link>
        </li>
      </ul>
      <div
        className="main-nav-btns"
        style={{ position: "relative" }}
        ref={dropdownRef}
      >
        <button
          className="profile-avatar-btn"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
            alt="User"
          />
        </button>

        {showDropdown && (
          <div className="profile-dropdown">
            <div className="dropdown-header">
              <p>{user.username}</p>
              <p style={{ fontSize: "0.8rem", color: "#666" }}>{user.email}</p>
            </div>
            <Link
              to="/profile"
              className="dropdown-item"
              onClick={() => setShowDropdown(false)}
            >
              <i className="ri-user-settings-line"></i> Pengaturan Profil
            </Link>
            <div className="dropdown-divider"></div>
            <button
              className="dropdown-item logout"
              onClick={handleLogout}
              style={{
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <i className="ri-logout-box-line"></i> Keluar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
