import React, { useState } from "react";
import "../styles/mainregister.css";
import { API_BASE_URL } from "../config/api";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const apiUrl = `${API_BASE_URL}/register.php`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (err) {
        console.error("Raw response:", text);
        alert("Server Error (Bukan JSON):\n" + text.substring(0, 200));
        return;
      }

      if (result.status === "success") {
        alert("Registrasi Berhasil! Silakan Login.");
        navigate("/login");
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Detail Error:", error);
      alert("Koneksi Gagal: " + error.message);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
          <div className="auth-header">
              <Link to="/" className="auth-logo">
                  <i className="ri-book-open-fill"></i> Smart Noted
              </Link>
              <h2>Buat Akun</h2>
              <p>Daftar untuk mulai mencatat dengan cerdas</p>
          </div>

          <form onSubmit={handleRegister}>
              <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <div className="input-wrapper">
                      <input 
                        type="text" 
                        id="username" 
                        placeholder="Buat username" 
                        required 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                  </div>
              </div>

              <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <div className="input-wrapper">
                      <input 
                        type="email" 
                        id="email" 
                        placeholder="Masukkan alamat email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                  </div>
              </div>

              <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrapper">
                      <input 
                        type="password" 
                        id="password" 
                        placeholder="Buat password minimal 8 karakter" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                  </div>
              </div>

              <button type="submit" className="btn-submit">Daftar Akun</button>
          </form>

          <div className="divider">
              <span>atau</span>
          </div>

          <div className="social-login">
              <button className="btn-social">
                  <i className="ri-google-fill"></i> Google
              </button>
          </div>

          <p className="auth-footer">
              Sudah punya akun? <Link to="/login">Masuk</Link>
          </p>
      </div>
    </div>
  );
};

export default Register;
