import React, { useState, useEffect } from 'react';
import Tesseract from 'tesseract.js';
import '../styles/mainscan.css';

const ScanHandwriting = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const [image, setImage] = useState(null);
    const [text, setText] = useState("");
    const [progress, setProgress] = useState(0);
    const [isProcessing, setIsUploading] = useState(false);
    const [scanHistory, setScanHistory] = useState([]);
    const [title, setTitle] = useState("Hasil Scan Baru");

    const API_URL = "http://127.0.0.1/tubes-webpro/backend/api/scan.php";

    const fetchHistory = async () => {
        if (!user) return;
        try {
            const res = await fetch(`${API_URL}?user_id=${user.id}`);
            const result = await res.json();
            if (result.status === "success") setScanHistory(result.data);
        } catch (e) { console.error(e); }
    };

    useEffect(() => { fetchHistory(); }, []);

    const handleImageChange = (e) => {
        if (e.target.files[0]) {
            setImage(URL.createObjectURL(e.target.files[0]));
            setText("");
            setProgress(0);
        }
    };

    const handleScan = () => {
        if (!image) return alert("Pilih gambar terlebih dahulu!");
        setIsUploading(true);
        Tesseract.recognize(image, 'ind+eng', {
            logger: (m) => {
                if (m.status === 'recognizing text') {
                    setProgress(parseInt(m.progress * 100));
                }
            },
        }).then(({ data: { text } }) => {
            setText(text);
            setIsUploading(false);
        });
    };

    const handleSave = async () => {
        if (!text) return;
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: user.id,
                    title: title,
                    scanned_text: text
                })
            });
            const result = await res.json();
            if (result.status === "success") {
                alert(result.message);
                fetchHistory();
                setText("");
                setImage(null);
            }
        } catch (e) { alert("Gagal menyimpan"); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Hapus hasil scan ini?")) return;
        try {
            const res = await fetch(`${API_URL}?id=${id}&user_id=${user.id}`, { method: "DELETE" });
            const result = await res.json();
            if (result.status === "success") fetchHistory();
        } catch (e) { alert("Gagal menghapus"); }
    };

    return (
        <div className="container-scan" style={{ padding: "40px 20px", background: "#f0f4ff", minHeight: "100vh" }}>
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                <header style={{ textAlign: "center", marginBottom: "40px" }}>
                    <h1 style={{ fontWeight: 800, color: "#1e1b4b" }}>AI Handwriting Scanner</h1>
                    <p style={{ color: "#5a67d8" }}>Ubah tulisan tangan menjadi catatan digital secara otomatis</p>
                </header>

                <div className="scan-main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>
                    {/* Area Input */}
                    <div className="scan-card" style={{ background: "white", padding: "30px", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }}>
                        <h3 style={{ marginBottom: "20px" }}>Input Gambar</h3>
                        <div className="drop-zone-scan" style={{ border: "2px dashed #cbd5e1", borderRadius: "16px", padding: "40px 20px", textAlign: "center", position: "relative", background: "#f8fafc" }}>
                            <input type="file" accept="image/*" onChange={handleImageChange} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer" }} />
                            {image ? (
                                <img src={image} alt="Preview" style={{ maxWidth: "100%", borderRadius: "12px" }} />
                            ) : (
                                <>
                                    <i className="ri-image-add-line" style={{ fontSize: "3rem", color: "#94a3b8" }}></i>
                                    <p style={{ color: "#64748b", marginTop: "10px" }}>Klik atau seret gambar tulisan tangan di sini</p>
                                </>
                            )}
                        </div>
                        {image && !isProcessing && (
                            <button onClick={handleScan} style={{ width: "100%", marginTop: "20px", background: "#4f46e5", color: "white", padding: "12px", borderRadius: "12px", border: "none", fontWeight: "700", cursor: "pointer" }}>
                                Mulai Scan AI
                            </button>
                        )}
                        {isProcessing && (
                            <div style={{ marginTop: "20px" }}>
                                <div style={{ height: "10px", background: "#e2e8f0", borderRadius: "5px", overflow: "hidden" }}>
                                    <div style={{ width: `${progress}%`, height: "100%", background: "#4f46e5", transition: "0.3s" }}></div>
                                </div>
                                <p style={{ textAlign: "center", fontSize: "14px", marginTop: "10px", color: "#4f46e5" }}>Sedang Memproses: {progress}%</p>
                            </div>
                        )}
                    </div>

                    {/* Area Hasil */}
                    <div className="scan-card" style={{ background: "white", padding: "30px", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }}>
                        <h3>Hasil Konversi Teks</h3>
                        <input 
                            type="text" 
                            placeholder="Judul Catatan..." 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)}
                            style={{ width: "100%", padding: "10px", margin: "15px 0", borderRadius: "8px", border: "1.5px solid #eef2ff", outline: "none" }}
                        />
                        <textarea 
                            value={text} 
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Teks hasil scan akan muncul di sini..." 
                            style={{ width: "100%", height: "250px", padding: "15px", borderRadius: "12px", border: "1.5px solid #eef2ff", resize: "none", fontSize: "14px", background: "#f8fafc" }}
                        />
                        {text && (
                            <button onClick={handleSave} style={{ width: "100%", marginTop: "20px", background: "#10b981", color: "white", padding: "12px", borderRadius: "12px", border: "none", fontWeight: "700", cursor: "pointer" }}>
                                Simpan ke Catatan Saya
                            </button>
                        )}
                    </div>
                </div>

                {/* Riwayat Scan */}
                <div style={{ marginTop: "40px" }}>
                    <h2 style={{ marginBottom: "20px", color: "#1e1b4b" }}>Riwayat Catatan Scan</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        {scanHistory.map(item => (
                            <div key={item.id} style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #eef2ff" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <h4 style={{ margin: 0, color: "#1e293b" }}>{item.title}</h4>
                                    <button onClick={() => handleDelete(item.id)} style={{ border: "none", background: "#fef2f2", color: "#ef4444", padding: "5px 10px", borderRadius: "8px", cursor: "pointer" }}><i className="ri-delete-bin-line"></i></button>
                                </div>
                                <p style={{ fontSize: "13px", color: "#64748b", margin: "10px 0", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.scanned_text}</p>
                                <span style={{ fontSize: "11px", color: "#94a3b8" }}>Scan pada: {new Date(item.created_at).toLocaleString('id-ID')}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScanHandwriting;
