import React, { useState, useEffect, useRef } from "react";
import "../styles/maincloud.css";

const Cloud = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [searchQuery, setSearchQuery] = useState("");
  const [cloudItems, setCloudItems] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [newName, setNewName] = useState("");

  const fileInputRef = useRef(null);
  const API_URL = "http://127.0.0.1/tubes-webpro/backend/api/cloud.php";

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
                                            <a href={item.url} className="file-title-link">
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
                                        
                                        <a href={item.url} download={item.file_name} className="btn-action-vanilla download" title="Download">
                                            <i className="ri-download-cloud-2-fill"></i>
                                        </a>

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

        {/* --- VANILLA CSS (NO TAILWIND) --- */}
        <style>{`
            .cloud-page-wrapper { min-height: 100vh; background-color: #f0f4ff; padding: 40px 20px; font-family: 'Inter', sans-serif; }
            .cloud-inner-content { max-width: 1000px; margin: 0 auto; }
            
            /* Header */
            .cloud-header-section { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
            .header-text h1 { font-size: 28px; font-weight: 800; color: #1a1b4b; margin: 0; }
            .header-text p { color: #5a67d8; font-weight: 500; margin: 5px 0 0 0; }
            
            .btn-main-upload { background-color: #4f46e5; color: #ffffff; padding: 12px 24px; border: none; border-radius: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.3s; box-shadow: 0 4px 15px rgba(79, 70, 229, 0.2); }
            .btn-main-upload:hover { background-color: #4338ca; transform: translateY(-2px); }
            .btn-main-upload:disabled { opacity: 0.6; cursor: not-allowed; }
            
            /* Search */
            .search-container { position: relative; margin-bottom: 25px; }
            .search-icon-blue { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #4f46e5; font-size: 20px; }
            .input-search-vanilla { width: 100%; padding: 15px 15px 15px 50px; border-radius: 16px; border: 2px solid #ffffff; background-color: #ffffff; outline: none; font-size: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.02); transition: 0.3s; }
            .input-search-vanilla:focus { border-color: #4f46e5; }
            
            /* Card & Rows */
            .file-card-container { background-color: #ffffff; border-radius: 24px; padding: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); }
            .file-row-item { display: flex; align-items: center; justify-content: space-between; padding: 15px 20px; border-bottom: 1px solid #f1f5f9; transition: 0.2s; }
            .file-row-item:last-child { border-bottom: none; }
            .file-row-item:hover { background-color: #f8fafc; border-radius: 16px; }
            
            .row-info-left { display: flex; align-items: center; flex: 1; min-width: 0; }
            .file-preview-square { width: 48px; height: 48px; border-radius: 12px; overflow: hidden; background-color: #f1f5f9; margin-right: 15px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border: 1px solid #e2e8f0; }
            .file-preview-square img { width: 100%; height: 100%; object-fit: cover; }
            .file-preview-square i { font-size: 24px; color: #4f46e5; }
            
            .name-and-meta { min-width: 0; }
            .file-title-link { display: block; font-weight: 700; color: #1e293b; text-decoration: none; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .file-title-link:hover { color: #4f46e5; }
            .meta-sub { font-size: 13px; color: #94a3b8; display: flex; gap: 8px; margin-top: 4px; }
            .divider-dot { color: #cbd5e1; }
            
            /* Action Buttons (Strictly Centered & Padded) */
            .row-actions-right { display: flex; gap: 10px; flex-shrink: 0; }
            .btn-action-vanilla { 
                border: none; 
                width: 42px; 
                height: 42px; 
                border-radius: 12px; 
                cursor: pointer; 
                display: grid; 
                place-items: center; 
                font-size: 22px; 
                transition: 0.2s; 
                text-decoration: none; 
                padding: 0;
                line-height: 1;
            }
            .btn-action-vanilla i {
                margin: 0;
                padding: 0;
                line-height: 1;
                display: block;
            }
            
            .btn-action-vanilla.edit { background-color: #fff7ed; color: #f59e0b; }
            .btn-action-vanilla.edit:hover { background-color: #ffedd5; transform: scale(1.05); }
            
            .btn-action-vanilla.download { background-color: #eef2ff; color: #4f46e5; }
            .btn-action-vanilla.download:hover { background-color: #e0e7ff; transform: scale(1.05); }
            
            .btn-action-vanilla.delete { 
                background-color: #ff0000; 
                color: #ffffff; 
            }
            .btn-action-vanilla.delete:hover { 
                background-color: #cc0000; 
                transform: scale(1.05) translateY(-2px);
                box-shadow: none;
            }
            .btn-action-vanilla.delete i {
                color: #ffffff;
            }
            
            /* Modal Vanilla Refined */
            .modal-bg-vanilla { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15, 23, 42, 0.5); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 9999; }
            .modal-box-vanilla { background: #ffffff; padding: 25px; border-radius: 20px; width: 90%; max-width: 360px; box-shadow: 0 20px 25px rgba(0,0,0,0.1); }
            .modal-box-vanilla h3 { margin: 0 0 15px 0; color: #1a1b4b; font-size: 18px; font-weight: 800; }
            .modal-input-vanilla { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1.5px solid #eef2ff; outline: none; margin-bottom: 20px; font-size: 15px; background-color: #f8fafc; }
            .modal-input-vanilla:focus { border-color: #4f46e5; }
            
            .modal-btns-vanilla { display: flex; gap: 10px; justify-content: flex-end; }
            .btn-save-vanilla { background-color: #4f46e5; color: #ffffff; border: none; padding: 8px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 14px; transition: 0.2s; }
            .btn-save-vanilla:hover { background-color: #4338ca; }
            .btn-cancel-vanilla { background-color: #f1f5f9; color: #64748b; border: none; padding: 8px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 14px; transition: 0.2s; }
            .btn-cancel-vanilla:hover { background-color: #e2e8f0; color: #1e293b; }
            
            .empty-box { padding: 80px 20px; text-align: center; color: #94a3b8; }
            .empty-box i { font-size: 60px; color: #cbd5e1; margin-bottom: 15px; display: block; }
            
            /* Responsive Mobile */
            @media (max-width: 600px) {
                .meta-sub { display: none; }
                .file-row-item { padding: 12px 15px; }
                .btn-action-vanilla { width: 36px; height: 36px; font-size: 18px; }
                .header-text h1 { font-size: 22px; }
            }
        `}</style>

    </div>
  );
};

export default Cloud;
