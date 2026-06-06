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
          style={{ 
            background: "none", 
            border: "none", 
            color: "white", 
            fontSize: "1.5rem", 
            cursor: "pointer",
            display: "none" // Will be shown via CSS media query
          }}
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
        <li><Link to="/scan-handwriting" className={isActive("/scan-handwriting")} onClick={() => setShowMobileMenu(false)}>Scan Tulis Tangan</Link></li>
      </ul>
      <div className="main-nav-btns" style={{ position: "relative" }} ref={dropdownRef}>
        <button 
          onClick={() => setShowDropdown(!showDropdown)}
          style={{ 
            border: "2px solid var(--accent-color)", 
            padding: "2px",
            background: "white",
            borderRadius: "50%", 
            cursor: "pointer", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            width: "42px",
            height: "42px",
            transition: "0.3s",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=wincarlinn" alt="User" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
        </button>

        {showDropdown && (
          <div className="profile-dropdown" style={{ 
            position: "absolute", 
            top: "125%", 
            right: 0, 
            background: "white", 
            boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)", 
            borderRadius: "16px", 
            padding: "12px", 
            minWidth: "220px", 
            zIndex: 1000,
            border: "1px solid #f1f5f9"
          }}>
            <div style={{ padding: "8px 12px 12px", borderBottom: "1px solid #f1f5f9", marginBottom: "8px" }}>
                <p style={{ margin: 0, fontWeight: "700", color: "#111827", fontSize: "0.95rem" }}>Wincarlinn</p>
                <p style={{ margin: 0, color: "#6b7280", fontSize: "0.8rem" }}>wincarlinn@gmail.com</p>
            </div>
            <Link to="/profile" onClick={() => setShowDropdown(false)} style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "12px", 
              padding: "10px 12px", 
              textDecoration: "none", 
              color: "#4b5563", 
              fontSize: "0.9rem",
              borderRadius: "10px",
              transition: "0.2s"
            }} onMouseOver={(e) => e.target.style.background = "#f8fafc"} onMouseOut={(e) => e.target.style.background = "transparent"}>
              <i className="ri-user-settings-line" style={{ fontSize: "1.1rem" }}></i> Pengaturan Profil
            </Link>
            <Link to="/dashboard" onClick={() => setShowDropdown(false)} style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "12px", 
              padding: "10px 12px", 
              textDecoration: "none", 
              color: "#4b5563", 
              fontSize: "0.9rem",
              borderRadius: "10px",
              transition: "0.2s"
            }} onMouseOver={(e) => e.target.style.background = "#f8fafc"} onMouseOut={(e) => e.target.style.background = "transparent"}>
              <i className="ri-dashboard-line" style={{ fontSize: "1.1rem" }}></i> Dashboard
            </Link>
            <div style={{ height: "1px", background: "#f1f5f9", margin: "8px 0" }}></div>
            <Link to="/" onClick={() => setShowDropdown(false)} style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "12px", 
              padding: "10px 12px", 
              textDecoration: "none", 
              color: "#ef4444", 
              fontSize: "0.9rem",
              fontWeight: "600",
              borderRadius: "10px",
              transition: "0.2s"
            }} onMouseOver={(e) => e.target.style.background = "#fff1f1"} onMouseOut={(e) => e.target.style.background = "transparent"}>
              <i className="ri-logout-box-line" style={{ fontSize: "1.1rem" }}></i> Keluar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
