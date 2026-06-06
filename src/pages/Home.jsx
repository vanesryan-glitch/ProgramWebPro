import React from "react";
import "../styles/mainhomepage.css";
import logo from "../assets/logo.jpeg";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="section-tag">Platform Belajar All-in-One</span>
          <h1>Belajar Lebih <span>Cerdas</span> Bukan Lebih Keras.</h1>
          <p>Kelola catatan, tugas, dan kolaborasi tim dalam satu platform modern yang dirancang untuk meningkatkan produktivitas akademik Anda.</p>
          <div className="hero-btns">
            <Link to="/dashboard" className="btn-primary">Buka Dashboard</Link>
            <a href="#features" className="btn-secondary">Pelajari Fitur</a>
          </div>
        </div>
        <div className="hero-visual">
          <img src={logo} alt="Smart Noted Learning Interface" className="hero-img" />
        </div>
      </section>

      <div className="trust-bar">
        <div className="trust-item"><h3>10k+</h3><p>Pengguna Aktif</p></div>
        <div className="trust-item"><h3>50k+</h3><p>Catatan Dibuat</p></div>
        <div className="trust-item"><h3>99%</h3><p>Kepuasan Siswa</p></div>
      </div>

      <section id="features" className="features-section">
        <span className="section-tag">Kenapa Smart Noted?</span>
        <h2 className="section-title">Fitur Yang Membantu Anda Berhasil</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-layout-masonry-fill"></i></div>
            <h4>Dashboard Terpadu</h4>
            <p>Pantau semua progres belajar, notifikasi, dan tugas mendatang dalam satu tampilan bersih.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-calendar-todo-fill"></i></div>
            <h4>Kalender Pintar</h4>
            <p>Atur jadwal kuliah, deadline tugas, dan sesi belajar kelompok tanpa takut terlewat.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-cloud-fill"></i></div>
            <h4>Penyimpanan Cloud</h4>
            <p>Simpan semua materi PDF, gambar, dan dokumen Anda secara aman dan akses di mana saja.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-team-fill"></i></div>
            <h4>Ruang Kolaborasi</h4>
            <p>Diskusi real-time dan kerja kelompok lebih efektif dengan fitur kolaborasi video & chat.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-shield-check-fill"></i></div>
            <h4>Keamanan Data</h4>
            <p>Privasi Anda adalah prioritas kami. Semua data catatan dan dokumen Anda terenkripsi dengan aman.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="ri-smartphone-fill"></i></div>
            <h4>Akses Multi-Device</h4>
            <p>Beralih dari laptop ke smartphone dengan sinkronisasi instan yang mulus.</p>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-box">
          <h2>Siap Untuk Meningkatkan Nilai Anda?</h2>
          <p>Bergabunglah dengan ribuan pelajar lainnya yang telah bertransformasi dengan Smart Noted.</p>
          <Link to="/dashboard" className="btn-primary" style={{ background: "white", color: "var(--secondary-ui)" }}>Mulai Belajar Gratis</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
