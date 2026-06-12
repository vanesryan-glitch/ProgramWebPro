import React, { useState } from "react";
import "../styles/mainkolaborasi.css";

const Collaboration = () => {
  const [meetingCode, setMeetingCode] = useState("");
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="meet-container">
        <div className="meet-left">
            <h1>Kolaborasi video & diskusi berkualitas tinggi untuk semua orang.</h1>
            <p>Smart Noted kini menyediakan ruang rapat yang aman, terintegrasi dengan catatan dan grup diskusi instan.</p>

            <div className="action-row">
                <button className="btn-new-meeting" onClick={() => setShowModal(true)}>
                    <i className="ri-video-add-line"></i> Rapat baru
                </button>

                <div className="join-input-group">
                    <i className="ri-keyboard-line"></i>
                    <input type="text" placeholder="Masukkan kode atau tautan" value={meetingCode} onChange={(e) => setMeetingCode(e.target.value)} />
                </div>
                <button className="btn-join" disabled={!meetingCode}>Gabung</button>
            </div>
            <hr />
            <div className="learn-more">
                <a href="#">Pelajari lebih lanjut</a> tentang Smart Noted Kolaborasi.
            </div>
        </div>

        <div className="meet-right">
            <div className="feature-card">
                <div className="feature-icon-circle">
                    <i className="ri-team-line"></i>
                </div>
                <h3>Dapatkan tautan yang dapat Anda bagikan</h3>
                <p>Klik <strong>Rapat baru</strong> untuk mendapatkan tautan yang dapat Anda kirimkan kepada orang yang ingin Anda ajak rapat.</p>
            </div>

            <div className="chat-teaser-panel">
                <div className="chat-teaser-header">
                    <h4>Ruang Diskusi</h4>
                    <span className="chat-tag">Fitur Unggulan</span>
                </div>
                {[
                  { name: "Arief Rahmadan", initial: "AR", text: "\"Sudah saya upload materi integral di folder bersama ya!\"", color: "#6366f1" },
                  { name: "Rara Azizah", initial: "RA", text: "\"Oke siap, nanti jam 7 kita bahas via video call.\"", color: "#10b981" }
                ].map((chat, i) => (
                  <div key={i} className="chat-msg-preview">
                      <div className="avatar" style={{ background: chat.color }}>{chat.initial}</div>
                      <div className="chat-msg-content">
                          <div className="name">{chat.name}</div>
                          <div className="text">{chat.text}</div>       
                      </div>
                  </div>
                ))}
                <button className="btn-view-chat">
                    <i className="ri-chat-3-line"></i> Masuk ke Grup Chat
                </button>
            </div>
        </div>

        {showModal && (
          <div className="modal-overlay">
              <div className="modal-content">       
                  <h3>Buat Rapat Baru</h3>
                  <button className="modal-btn" onClick={() => alert("Tautan disalin!")}>
                      <i className="ri-link"></i> Dapatkan tautan rapat
                  </button>
                  <button className="modal-btn" onClick={() => setShowModal(false)}>Tutup</button>
              </div>
          </div>
        )}
    </div>
  );
};

export default Collaboration;
