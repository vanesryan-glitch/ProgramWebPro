import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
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

// Komponen Proteksi Route
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppContent() {
  const location = useLocation();
  const hideNavFooter = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="app">
      {!hideNavFooter && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Rute yang Dilindungi */}
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
          <Route path="/cloud" element={<ProtectedRoute><Cloud /></ProtectedRoute>} />
          <Route path="/collaboration" element={<ProtectedRoute><Collaboration /></ProtectedRoute>} />
          
          {/* Redirect jika route tidak ditemukan atau akses root saat login */}
          <Route path="*" element={<Navigate to="/" replace />} />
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


    // import { useEffect } from 'react';
    // import Cloud from './pages/Cloud';

    // function App() {
    //   useEffect(() => {
    //     // Otomatis set data user di localStorage sehingga Cloud.jsx dapat membaca user_id
    //     const mockUser = { id: 1, username: 'user_biasa' };
    //     localStorage.setItem("user", JSON.stringify(mockUser));
    //   }, []);

    //   return (
    //     <Cloud />
    //   );
    // }

    // export default App;