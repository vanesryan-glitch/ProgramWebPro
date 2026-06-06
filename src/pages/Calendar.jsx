import React, { useState, useEffect } from "react";
import "../styles/mainkalender.css";

const Calendar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [currentDate, setCurrentDate] = useState(new Date());
  const monthYearStr = currentDate.toLocaleString("id-ID", { month: "long", year: "numeric" });
  const daysOfWeek = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const startDay = firstDayOfMonth.getDay();
  const endDate = lastDayOfMonth.getDate();

  const [allTasks, setAllTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("Semua");

  // Form states
  const [formData, setFormData] = useState({
    title: "",
    time: "",
    priority: "Sedang",
    description: ""
  });

  const API_URL = "http://127.0.0.1/tubes-webpro/backend/api/kalender.php";

  const fetchTasks = async () => {
    if (!user) return;
    try {
      const response = await fetch(`${API_URL}?user_id=${user.id}`);
      const text = await response.text();
      const result = JSON.parse(text);
      if (result.status === "success") {
        setAllTasks(result.data.map(t => ({ ...t, completed: parseInt(t.completed) === 1 })));
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [currentDate]);

  const renderCalendarDays = () => {
    let days = [];
    daysOfWeek.forEach(day => days.push(<div key={`h-${day}`} className="day header-day">{day}</div>));
    for (let i = 0; i < startDay; i++) days.push(<div key={`b-${i}`} className="day empty"></div>);
    for (let d = 1; d <= endDate; d++) {
      const fullDate = `${d} ${monthYearStr}`;
      const hasTask = allTasks.some(t => t.event_date === fullDate);
      days.push(
        <div 
          key={d} 
          className={`day ${hasTask ? "has-task" : ""} ${selectedDate === fullDate ? "selected" : ""}`} 
          onClick={() => { 
            setSelectedDate(fullDate); 
            setEditingTask(null);
            setFormData({ title: "", time: "", priority: "Sedang", description: "" });
          }}
        >
          {d}
        </div>
      );
    }
    return days;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      user_id: user.id,
      event_date: selectedDate,
      id: editingTask ? editingTask.id : null
    };

    try {
      const method = editingTask ? "PUT" : "POST";
      const response = await fetch(API_URL, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (result.status === "success") {
        alert(result.message);
        setSelectedDate(null);
        setEditingTask(null);
        fetchTasks();
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      alert("Gagal terhubung ke server");
    }
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setSelectedDate(task.event_date);
    setFormData({
      title: task.title,
      time: task.time,
      priority: task.priority,
      description: task.description
    });
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Hapus jadwal ini?")) return;
    try {
      const response = await fetch(`${API_URL}?id=${id}&user_id=${user.id}`, {
        method: "DELETE"
      });
      const result = await response.json();
      if (result.status === "success") {
        fetchTasks();
      }
    } catch (error) {
      alert("Gagal menghapus");
    }
  };

  const toggleComplete = async (id) => {
    try {
      const response = await fetch(API_URL, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, user_id: user.id })
      });
      const result = await response.json();
      if (result.status === "success") {
        fetchTasks();
      }
    } catch (error) {
      alert("Gagal update status");
    }
  };

  const filteredTasks = allTasks
    .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(t => filterPriority === "Semua" ? true : t.priority === filterPriority);

  return (
    <div className="container">
        <h1 style={{ textAlign: "center", margin: "3rem 0", color: "var(--secondary-ui)", fontWeight: 800 }}>Jadwal Akademik & Tugas</h1>

        <div className="calendar-main-layout">
          <div className="calendar-left-pane">
            <div className="calendar-nav-container" style={{boxShadow: "none", padding: "0 0 1.5rem 0", marginBottom: "1.5rem", borderBottom: "1px solid #f1f5f9"}}>
                <button className="calendar-nav-btn" onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>
                  <i className="ri-arrow-left-s-line"></i> Prev
                </button>
                <h2 style={{ color: "var(--secondary-ui)", fontSize: "1.4rem" }}>{monthYearStr}</h2>    
                <button className="calendar-nav-btn" onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>
                  Next <i className="ri-arrow-right-s-line"></i>
                </button>
            </div>
            <div className="calendar-container">
              {renderCalendarDays()}
            </div>
          </div>

          <div className={`calendar-right-pane ${selectedDate ? "active" : ""}`}>
            {selectedDate ? (
              <div className="task-form-container">
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem"}}>
                  <h2 style={{ fontSize: "1.4rem", color: "var(--secondary-ui)" }}>{editingTask ? "Edit Tugas" : "Tambah Tugas"}</h2>
                  <span style={{background: "var(--accent-color)", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "0.85rem"}}>{selectedDate}</span>
                </div>
                <form onSubmit={handleSave}>
                  <div className="form-group">
                      <label>Nama Tugas / Alarm</label>
                      <input 
                        type="text" 
                        value={formData.title} 
                        onChange={(e) => setFormData({...formData, title: e.target.value})} 
                        required 
                      />      
                  </div>
                  <div style={{ display: "flex", gap: "1rem" }}>
                      <div className="form-group" style={{ flex: 1 }}>
                          <label>Waktu</label>
                          <input 
                            type="time" 
                            value={formData.time} 
                            onChange={(e) => setFormData({...formData, time: e.target.value})} 
                            required 
                          />
                      </div>
                      <div className="form-group" style={{ flex: 1 }}>
                          <label>Prioritas</label>
                          <select 
                            value={formData.priority} 
                            onChange={(e) => setFormData({...formData, priority: e.target.value})}
                            style={{ width: "100%", padding: "0.75rem", borderRadius: "0.75rem", border: "1.5px solid #e2e8f0" }}
                          >
                              <option value="Tinggi">Tinggi</option>
                              <option value="Sedang">Sedang</option>
                              <option value="Rendah">Rendah</option>
                          </select>
                      </div>
                  </div>
                  <div className="form-group">
                      <label>Catatan Tambahan</label>
                      <textarea 
                        rows="4" 
                        value={formData.description} 
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      ></textarea>     
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
                    {editingTask ? "Update Jadwal" : "Simpan Jadwal"}
                  </button>
                  <button type="button" className="btn-secondary" style={{ width: "100%", marginTop: "0.5rem", border: "none" }} onClick={() => setSelectedDate(null)}>Batal</button>
                </form>
              </div>
            ) : (
              <div className="form-placeholder">
                <i className="ri-calendar-check-line"></i>
                <p>Pilih tanggal pada kalender untuk <br/><strong>mulai mengatur tugas</strong>.</p>
              </div>
            )}
          </div>
        </div>

        <div className="task-summary-section">
            <div className="task-summary-header" style={{ flexWrap: "wrap", gap: "1rem" }}>
                <h3 style={{ color: "var(--secondary-ui)", minWidth: "250px" }}><i className="ri-alarm-line" style={{ color: "var(--accent-color)", marginRight: "8px" }}></i> Daftar Alarm & Tugas</h3>
                
                <div className="task-controls" style={{ display: "flex", gap: "0.75rem", flex: 1, justifyContent: "flex-end" }}>
                  <div style={{ position: "relative", flex: 1, maxWidth: "300px" }}>
                    <i className="ri-search-line" style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}></i>
                    <input 
                      type="text" 
                      placeholder="Cari tugas..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ padding: "0.5rem 1rem 0.5rem 2.2rem", borderRadius: "10px", border: "1.5px solid #e2e8f0", width: "100%" }}
                    />
                  </div>
                  <select 
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    style={{ padding: "0.5rem", borderRadius: "10px", border: "1.5px solid #e2e8f0" }}
                  >
                    <option value="Semua">Semua Prioritas</option>
                    <option value="Tinggi">Tinggi</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Rendah">Rendah</option>
                  </select>
                </div>
            </div>

            <div className="task-grid">
                {filteredTasks.length === 0 ? (
                  <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}> 
                      <i className="ri-calendar-todo-line" style={{ fontSize: "3rem", opacity: 0.2, marginBottom: "1rem", display: "block" }}></i>
                      {allTasks.length === 0 ? "Belum ada jadwal yang diset." : "Tidak ada tugas yang cocok dengan pencarian."}
                  </div>
                ) : (
                  filteredTasks.sort((a,b) => a.time.localeCompare(b.time)).map(task => (
                    <div key={task.id} className="task-card" style={{ 
                      borderLeft: `5px solid ${task.priority === "Tinggi" ? "#ef4444" : (task.priority === "Sedang" ? "#f59e0b" : "#3b82f6")}`,
                      opacity: task.completed ? 0.6 : 1,
                      background: task.completed ? "#f1f5f9" : "#f8fafc"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                            <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
                              <input 
                                type="checkbox" 
                                checked={task.completed} 
                                onChange={() => toggleComplete(task.id)}
                                style={{ marginTop: "6px", width: "18px", height: "18px", cursor: "pointer" }}
                              />
                              <div>
                                <h4 style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</h4>
                                <span className="time-tag"><i className="ri-alarm-line"></i> {task.time}</span>
                              </div>
                            </div>
                            <div style={{display: "flex", gap: "8px"}}>
                              <button onClick={() => startEdit(task)} style={{border: "none", background: "#f1f5f9", padding: "5px", borderRadius: "5px", cursor: "pointer"}} title="Edit"><i className="ri-edit-line" style={{color: "var(--accent-color)"}}></i></button>
                              <button onClick={() => deleteTask(task.id)} style={{border: "none", background: "#fee2e2", padding: "5px", borderRadius: "5px", cursor: "pointer"}} title="Hapus"><i className="ri-delete-bin-line" style={{color: "#ef4444"}}></i></button>
                            </div>
                        </div>
                        <p style={{ fontSize: "0.85rem", color: "var(--text-main)", margin: "0.5rem 0 0.5rem 30px" }}>{task.description}</p>     
                        <span className="date-tag" style={{ marginLeft: "30px" }}><i className="ri-calendar-line"></i> {task.event_date}</span>
                    </div>
                  ))
                )}
            </div>
        </div>
    </div>
  );
};

export default Calendar;
