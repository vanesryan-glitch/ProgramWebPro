import React, { useState, useEffect, useRef } from "react";
import "../styles/maincloud.css";
import { API_BASE_URL } from "../config/api";

const Cloud = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [searchQuery, setSearchQuery] = useState("");
  const [cloudItems, setCloudItems] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [newName, setNewName] = useState("");

  const fileInputRef = useRef(null);
  const API_URL = `${API_BASE_URL}/cloud.php`;

  const fetchFiles = async () => {
    if (!user) return;
    try {
      const response = await fetch(`${API_URL}?user_id=${user.id}`);
      const result = await response.json();
      if (result.status === "success") {
        setCloudItems(result.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handlePreview = (item) => {
    const isSupported = item.file_type.startsWith("image/") || item.file_type === "application/pdf";
    if (isSupported) {
      setPreviewItem(item);
      setShowPreviewModal(true);
    }
    // Jika tidak didukung (seperti Word), tidak melakukan apa-apa sesuai permintaan user
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", user.id);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.status === "success") {
        fetchFiles();
      } else {
        alert("Upload gagal: " + result.message);
      }
    } catch (error) {
      alert("Gagal terhubung ke server");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleRename = async () => {
    if (!newName) return;
    try {
      const response = await fetch(API_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingItem.id,
          user_id: user.id,
          file_name: newName
        }),
      });
      const result = await response.json();
      if (result.status === "success") {
        setShowEditModal(false);
        fetchFiles();
      }
    } catch (error) {
      alert("Gagal mengubah nama");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus item ini selamanya?")) {
      try {
        const response = await fetch(`${API_URL}?id=${id}&user_id=${user.id}`, {
          method: "DELETE"
        });
        const result = await response.json();
        if (result.status === "success") {
          fetchFiles();
        }
      } catch (error) {
        alert("Gagal menghapus file");
      }
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const filteredItems = cloudItems.filter(item => 
    item.file_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="cloud-page-wrapper">
        <div className="cloud-inner-content">
            
            {/* --- HEADER --- */}
            <div className="cloud-header-section">
                <div className="header-text">
                    <h1>Cloud Storage</h1>
                    <p>Total {cloudItems.length} berkas diunggah</p>
                </div>
                
                <div className="header-actions">
                    <input type="file" ref={fileInputRef} onChange={handleUpload} style={{ display: "none" }} />
                    <button 
                        onClick={() => fileInputRef.current.click()}
                        disabled={isUploading}
                        className="btn-main-upload"
                    >
                        {isUploading && <i className="ri-loader-4-line ri-spin"></i>}
                        {isUploading ? "Proses..." : "Upload File"}
                    </button>
                </div>
            </div>

            {/* --- SEARCH BAR --- */}
            <div className="search-container">
                <i className="ri-search-line search-icon-blue"></i>
                <input 
                    type="text" 
                    placeholder="Cari berkas Anda..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-search-vanilla"
                />
            </div>

            {/* --- FILE LIST CARD --- */}
            <div className="file-card-container">
                {filteredItems.length === 0 ? (
                    <div className="empty-box">
                        <i className="ri-folder-open-line"></i>
                        <h3>Kosong</h3>
                        <p>Belum ada berkas yang tersimpan.</p>
                    </div>
                ) : (
                    <div className="list-wrapper">
                        {filteredItems.map((item) => {
                            const isImage = item.file_type.startsWith("image/");
                            return (
                                <div key={item.id} className="file-row-item">
                                    {/* KIRI: Preview & Detail */}
                                    <div className="row-info-left">
                                        <div className="file-preview-square">
                                            {isImage ? (
                                                <img src={item.url} alt="" />
                                            ) : (
                                                <i className="ri-file-3-fill"></i>
                                            )}
                                        </div>

                                        <div className="name-and-meta">
                                            <a 
                                                href={item.url} 
                                                className="file-title-link"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handlePreview(item);
                                                }}
                                            >
                                                {item.file_name}
                                            </a>
                                            <div className="meta-sub">
                                                <span>{formatSize(item.file_size)}</span>
                                                <span className="divider-dot">•</span>
                                                <span>{item.file_type.split('/')[1].toUpperCase()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* KANAN: Tombol Aksi */}
                                    <div className="row-actions-right">
                                        <button onClick={() => { setEditingItem(item); setNewName(item.file_name); setShowEditModal(true); }} className="btn-action-vanilla edit" title="Rename">
                                            <i className="ri-edit-box-line"></i>
                                        </button>
                                        
                                        <button onClick={() => handleDelete(item.id)} className="btn-action-vanilla delete" title="Delete">
                                            <i className="ri-delete-bin-line"></i>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>

        {/* Modal Rename */}
        {showEditModal && (
            <div className="modal-bg-vanilla">
                <div className="modal-box-vanilla">
                    <h3>Ganti Nama Berkas</h3>
                    <input 
                        type="text" 
                        value={newName} 
                        onChange={(e) => setNewName(e.target.value)} 
                        autoFocus
                        className="modal-input-vanilla"
                    />
                    <div className="modal-btns-vanilla">
                        <button className="btn-cancel-vanilla" onClick={() => setShowEditModal(false)}>Batal</button>
                        <button className="btn-save-vanilla" onClick={handleRename}>Simpan</button>
                    </div>
                </div>
            </div>
        )}

        {/* Modal Preview */}
        {showPreviewModal && previewItem && (
            <div className="modal-bg-vanilla" onClick={() => setShowPreviewModal(false)}>
                <div className="modal-box-preview" onClick={(e) => e.stopPropagation()}>
                    <div className="preview-header">
                        <h3>{previewItem.file_name}</h3>
                        <button className="btn-close-preview" onClick={() => setShowPreviewModal(false)}>
                            <i className="ri-close-line"></i>
                        </button>
                    </div>

                    <div className="preview-body">
                        {previewItem.file_type.startsWith("image/") ? (
                            <img src={previewItem.url} alt={previewItem.file_name} />
                        ) : (
                            <iframe src={previewItem.url} title="PDF Preview" />
                        )}
                    </div>
                </div>
            </div>
        )}

    </div>
  );
};

export default Cloud;
