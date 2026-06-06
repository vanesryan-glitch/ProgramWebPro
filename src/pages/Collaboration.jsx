import React, { useState } from "react";
import "../styles/mainkolaborasi.css";

const Collaboration = () => {
  const [meetingCode, setMeetingCode] = useState("");
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="meet-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "calc(100vh - 160px)", gap: "4rem", padding: "2rem 5%" }}>
        <div className="meet-left" style={{ flex: 1, maxWidth: "500px" }}>
            <h1 style={{ fontSize: "2.8rem", color: "#111827", lineHeight: "1.2", marginBottom: "1.5rem" }}>Kolaborasi video & diskusi berkualitas tinggi untuk semua orang.</h1>
            <p style={{ fontSize: "1.2rem", color: "#6b7280", marginBottom: "2.5rem" }}>Smart Noted kini menyediakan ruang rapat yang aman, terintegrasi dengan catatan dan grup diskusi instan.</p>

            <div className="action-row" style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                <button className="btn-new-meeting" style={{ background: "#4f46e5", color: "white", padding: "0.8rem 1.5rem", borderRadius: "4px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem" }} onClick={() => setShowModal(true)}>
                    <i className="ri-video-add-line"></i> Rapat baru
                </button>

                <div className="join-input-group" style={{ display: "flex", alignItems: "center", border: "1px solid #747775", borderRadius: "4px", padding: "0.4rem 0.8rem", background: "white", flex: 1 }}>
                    <i className="ri-keyboard-line" style={{ color: "#5f6368", marginRight: "0.5rem" }}></i>
                    <input type="text" placeholder="Masukkan kode atau tautan" value={meetingCode} onChange={(e) => setMeetingCode(e.target.value)} style={{ border: "none", outline: "none", width: "100%" }} />
                </div>
                <button className="btn-join" disabled={!meetingCode} style={{ color: meetingCode ? "#4f46e5" : "#bdc1c6", fontWeight: "600", background: "none", border: "none", cursor: "pointer" }}>Gabung</button>
            </div>
            <hr style={{ margin: "2rem 0", border: 0, borderTop: "1px solid #e0e0e0" }} />
            <div className="learn-more" style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                <a href="#" style={{ color: "#4f46e5", textDecoration: "none" }}>Pelajari lebih lanjut</a> tentang Smart Noted Kolaborasi.
            </div>
        </div>

        <div className="meet-right" style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div className="feature-card" style={{ background: "white", padding: "2.5rem", borderRadius: "1rem", boxShadow: "var(--shadow-lg)", textAlign: "center" }}>
                <div className="feature-icon-circle" style={{ width: "80px", height: "80px", background: "#e8f0fe", color: "#4f46e5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", margin: "0 auto 1.5rem" }}>
                    <i className="ri-team-line"></i>
                </div>
                <h3>Dapatkan tautan yang dapat Anda bagikan</h3>
                <p>Klik <strong>Rapat baru</strong> untuk mendapatkan tautan yang dapat Anda kirimkan kepada orang yang ingin Anda ajak rapat.</p>
            </div>

            <div className="chat-teaser-panel" style={{ background: "#f1f3f4", borderRadius: "1rem", padding: "1.5rem", border: "1px dashed #dadce0" }}>
                <div className="chat-teaser-header" style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <h4 style={{ fontSize: "0.9rem", color: "#1e3a8a", textTransform: "uppercase" }}>Ruang Diskusi</h4>
                    <span style={{ background: "#4f46e5", color: "white", fontSize: "0.7rem", padding: "2px 8px", borderRadius: "10px" }}>Fitur Unggulan</span>
                </div>
                {[
                  { name: "Arief Rahmadan", initial: "AR", text: "\"Sudah saya upload materi integral di folder bersama ya!\"", color: "#6366f1" },
                  { name: "Rara Azizah", initial: "RA", text: "\"Oke siap, nanti jam 7 kita bahas via video call.\"", color: "#10b981" }
                ].map((chat, i) => (
                  <div key={i} className="chat-msg-preview" style={{ display: "flex", gap: "0.75rem", marginBottom: "0.75rem", background: "white", padding: "0.75rem", borderRadius: "8px" }}>
                      <div className="avatar" style={{ width: "32px", height: "32px", borderRadius: "50%", background: chat.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: "bold" }}>{chat.initial}</div>
                      <div className="chat-msg-content">
                          <div className="name" style={{ fontSize: "0.8rem", fontWeight: "600" }}>{chat.name}</div>
                          <div className="text" style={{ fontSize: "0.75rem", color: "#6b7280" }}>{chat.text}</div>       
                      </div>
                  </div>
                ))}
                <button className="btn-view-chat" style={{ width: "100%", background: "white", border: "1px solid #dadce0", padding: "0.6rem", borderRadius: "4px", color: "#4f46e5", cursor: "pointer" }}>
                    <i className="ri-chat-3-line"></i> Masuk ke Grup Chat
                </button>
            </div>
        </div>

        {showModal && (
          <div id="modalOverlay" style={{ display: "flex", position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 2000, alignItems: "center", justifyContent: "center" }}>
              <div style={{ background: "white", padding: "2rem", borderRadius: "8px", width: "90%", maxWidth: "400px" }}>       
                  <h3 style={{ marginBottom: "1rem" }}>Buat Rapat Baru</h3>
                  <button style={{ width: "100%", textAlign: "left", marginBottom: "0.5rem", padding: "0.8rem", borderRadius: "4px", border: "1px solid #eee", background: "white" }} onClick={() => alert("Tautan disalin!")}>
                      <i className="ri-link"></i> Dapatkan tautan rapat
                  </button>
                  <button style={{ width: "100%", textAlign: "left", padding: "0.8rem", borderRadius: "4px", border: "1px solid #eee", background: "white" }} onClick={() => setShowModal(false)}>Tutup</button>
              </div>
          </div>
        )}
    </div>
  );
};

export default Collaboration;
