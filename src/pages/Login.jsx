import React, { useState } from "react";
import "../styles/mainlogin.css";
import { API_BASE_URL } from "../config/api";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const apiUrl = `${API_BASE_URL}/login.php`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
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
        localStorage.setItem("user", JSON.stringify(result.data));
        alert("Login Berhasil!");
        navigate("/home");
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
              <h2>Selamat Datang</h2>
              <p>Masuk ke akun Anda untuk melanjutkan</p>
          </div>

          <form onSubmit={handleLogin}>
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
                        placeholder="Masukkan password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                  </div>
              </div>

              <div className="auth-utils">
                  <a href="#" className="forgot-pw">Lupa password?</a>
              </div>

              <button type="submit" className="btn-submit">Masuk</button>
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
              Belum punya akun? <Link to="/register">Daftar</Link>
          </p>
      </div>
    </div>
  );
};

export default Login;
