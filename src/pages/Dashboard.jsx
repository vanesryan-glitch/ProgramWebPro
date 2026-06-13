import React, { useState } from "react";
import "../styles/maindashboar.css";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [showNotif, setShowNotif] = useState(false);
  const [showTranslate, setShowTranslate] = useState(false);
  
  // Ambil data user dari localStorage
  const user = JSON.parse(localStorage.getItem("user")) || { username: "User" };

  return (
    <div className="dashboard-container">
      <div className="welcome-section">
        <div className="welcome-text">
          <h2>Halo, {user.username}! 👋</h2>
          <p>Ayo lanjutkan belajarmu hari ini.</p>
        </div>

        <div className="header-actions">
          <div className="translate-center">
            <div className="translate-btn" onClick={() => { setShowTranslate(!showTranslate); setShowNotif(false); }}>
              <i className="ri-translate-2"></i>
            </div>
            {showTranslate && (
              <div className="translate-dropdown show">
                <div className="translate-header">Pilih Bahasa</div>
                {["en", "id", "zh", "es", "ar"].map(lang => (
                  <div key={lang} className="lang-item" onClick={() => alert(`Bahasa diubah ke: ${lang}`)}>
                    <img src={`https://flagcdn.com/w20/${lang === "en" ? "gb" : lang === "zh" ? "cn" : lang === "ar" ? "sa" : lang}.png`} alt={lang} />
                    <span>{lang === "en" ? "Inggris" : lang === "id" ? "Indonesia" : lang === "zh" ? "Mandarin" : lang === "es" ? "Spanyol" : "Arab"}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="notification-center">
            <div className="notif-btn" onClick={() => { setShowNotif(!showNotif); setShowTranslate(false); }}>
              <i className="ri-notification-3-line"></i>
              <span className="notif-badge">3</span>
            </div>

            {showNotif && (
              <div className="notif-dropdown show">
                <div className="notif-header">Notifikasi Terbaru</div>
                <div className="notif-item">
                  <i className="ri-team-line"></i>
                  <div className="notif-content">
                    <p><strong>Arief</strong> mengundang Anda ke Room Matematika.</p>
                    <span>5 menit yang lalu</span>
                  </div>
                </div>
                <div className="notif-item">
                  <i className="ri-calendar-event-line"></i>
                  <div className="notif-content">
                    <p>Tugas <strong>Fisika</strong> besok sudah jatuh tempo!</p>
                    <span>2 jam yang lalu</span>
                  </div>
                </div>
                <div className="notif-footer">
                  <a href="#">Lihat Semua</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card-simple">
          <h3>24</h3>
          <p>Catatan Tersimpan</p>
        </div>
        <div className="stat-card-simple stat-card-success">
          <h3>8</h3>
          <p>Tugas Minggu Ini</p>
        </div>
      </div>

      <h3 className="dashboard-section-title">Akses Cepat</h3>

      <div className="feature-grid">
        <Link to="/calendar" className="feature-box">
          <i className="ri-calendar-todo-line"></i>
          <h4>Cek Jadwal</h4>
          <p>Lihat deadline dan agenda belajar harianmu.</p>
        </Link>
        <Link to="/cloud" className="feature-box">
          <i className="ri-folder-open-line"></i>
          <h4>Buka Cloud</h4>
          <p>Akses semua materi dan file pembelajaran.</p>
        </Link>
        <Link to="/collaboration" className="feature-box">
          <i className="ri-group-line"></i>
          <h4>Kolaborasi</h4>
          <p>Belajar bareng teman di ruang diskusi.</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
