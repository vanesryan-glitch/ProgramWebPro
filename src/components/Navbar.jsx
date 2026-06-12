import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "active" : "";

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
        <li><Link to="/home" className={isActive("/home")} onClick={() => setShowMobileMenu(false)}>Home</Link></li>
        <li><Link to="/dashboard" className={isActive("/dashboard")} onClick={() => setShowMobileMenu(false)}>Dashboard</Link></li>
        <li><Link to="/calendar" className={isActive("/calendar")} onClick={() => setShowMobileMenu(false)}>Kalender</Link></li>
        <li><Link to="/cloud" className={isActive("/cloud")} onClick={() => setShowMobileMenu(false)}>Cloud</Link></li>
        <li><Link to="/collaboration" className={isActive("/collaboration")} onClick={() => setShowMobileMenu(false)}>Kolaborasi</Link></li>
      </ul>
      <div className="main-nav-btns" style={{ position: "relative" }} ref={dropdownRef}>
        <button 
          className="profile-avatar-btn"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="User" />
        </button>

        {showDropdown && (
          <div className="profile-dropdown">
            <div className="dropdown-header">
                <p>John Doe</p>
                <p>JohnDoe1@gmail.com</p>
            </div>
            <Link to="/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
              <i className="ri-user-settings-line"></i> Pengaturan Profil
            </Link>
            <Link to="/dashboard" className="dropdown-item" onClick={() => setShowDropdown(false)}>
              <i className="ri-dashboard-line"></i> Dashboard
            </Link>
            <div className="dropdown-divider"></div>
            <Link to="/" className="dropdown-item logout" onClick={() => setShowDropdown(false)}>
              <i className="ri-logout-box-line"></i> Keluar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
