import React, { useState } from "react";
import "../styles/mainprofile.css";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("edit");

  return (
    <div className="profile-container">
        <div className="profile-card">
            <div className="profile-hero"></div>
            
            <div className="profile-info-header">
                <div className="profile-avatar-wrapper">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Avatar" className="profile-avatar" />
                </div>
                <div className="profile-name-section">
                    <h1>John Doe</h1>
                    <p>Mahasiswa • Akun terverifikasi</p>
                </div>
            </div>

            <div className="profile-body">
                <aside className="profile-nav">
                    { [
                      { id: "edit", icon: "ri-user-3-line", label: "Info Pribadi" },
                      { id: "security", icon: "ri-lock-password-line", label: "Keamanan" },
                      { id: "notif", icon: "ri-notification-3-line", label: "Notifikasi" },
                      { id: "privacy", icon: "ri-shield-user-line", label: "Privasi" },
                      { id: "history", icon: "ri-history-line", label: "Riwayat Aktivitas" }
                    ].map(item => (
                      <button 
                        key={item.id}
                        className={`profile-nav-btn ${activeTab === item.id ? "active" : ""}`}
                        onClick={() => setActiveTab(item.id)}
                      >
                        <i className={item.icon}></i> {item.label}
                      </button>
                    ))}
                    <div className="profile-nav-divider"></div>
                    <a href="/" className="profile-logout-btn">
                      <i className="ri-logout-box-line"></i> Keluar
                    </a>
                </aside>

                <main className="profile-content">
                    <div className="profile-content-box">
                        {activeTab === "edit" && (
                            <form onSubmit={(e) => { e.preventDefault(); alert("Berhasil Disimpan!"); }}>
                                <div className="form-grid">
                                    <div className="form-item">
                                        <label>Nama Depan</label>
                                        <input type="text" defaultValue="John Doe" />
                                    </div>
                                    <div className="form-item">
                                        <label>Nama Belakang</label>
                                        <input type="text" defaultValue="" />
                                    </div>
                                    <div className="form-item full">
                                        <label>Alamat Email</label>
                                        <input type="email" defaultValue="JohnDoe1@gmail.com" disabled />
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button type="button" className="btn-ghost">Batal</button>
                                    <button type="submit" className="btn-save">Simpan Perubahan</button>
                                </div>
                            </form>
                        )}

                        {(activeTab === "security" || activeTab === "notif" || activeTab === "privacy" || activeTab === "history") && (
                            <div className="developing-feature">
                                <i className="ri-settings-4-line"></i>
                                <p>Fitur ini sedang dalam pengembangan.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    </div>
  );
};

export default Profile;
