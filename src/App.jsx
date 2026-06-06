import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Calendar from "./pages/Calendar";
import Cloud from "./pages/Cloud";
import Collaboration from "./pages/Collaboration";
import ScanHandwriting from "./pages/ScanHandwriting";

function AppContent() {
  const location = useLocation();
  const hideNavFooter = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="app">
      {!hideNavFooter && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/cloud" element={<Cloud />} />
          <Route path="/collaboration" element={<Collaboration />} />
          <Route path="/scan-handwriting" element={<ScanHandwriting />} />
        </Routes>
      </main>
      {!hideNavFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <AppContent />
      </div>
    </Router>
  );
}

export default App;
