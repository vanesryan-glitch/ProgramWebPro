import { useState, useEffect } from "react";
import "../styles/mainkalender.css";
import { API_BASE_URL } from "../config/api";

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

  const API_URL = `${API_BASE_URL}/kalender.php`;

  const fetchTasks = async () => {
    if (!user) return;
    try {
      const response = await fetch(`${API_URL}?user_id=${user.id}`);
      const text = await response.text();
      const result = JSON.parse(text);
      if (result.status === "success") {
        setAllTasks(result.data.map(t => ({ ...t, completed: parseInt(t.completed) === 1 })));
      }
    } catch (e) {
      console.error("Fetch error:", e);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    } catch {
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
    } catch {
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
    } catch {
      alert("Gagal update status");
    }
  };

  const filteredTasks = allTasks
    .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(t => filterPriority === "Semua" ? true : t.priority === filterPriority);

  return (
    <div className="container calendar-page">
        <h1 className="calendar-title">Jadwal Akademik & Tugas</h1>

        <div className="calendar-main-layout">
          <div className="calendar-left-pane">
            <div className="calendar-nav-container">
                <button className="calendar-nav-btn" onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>
                  <i className="ri-arrow-left-s-line"></i> Prev
                </button>
                <h2 className="calendar-month-title">{monthYearStr}</h2>    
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
                  <span className="selected-date-tag">{selectedDate}</span>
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
                            className="priority-select"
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
                  <button type="submit" className="btn-primary btn-full">
                    {editingTask ? "Update Jadwal" : "Simpan Jadwal"}
                  </button>
                  <button type="button" className="btn-secondary btn-cancel-task" onClick={() => setSelectedDate(null)}>Batal</button>
                </form>
              </div>
            ) : (
              <div className="form-placeholder">
                <i className="ri-calendar-check-line"></i>
                <p>Pilih tanggal pada kalender untuk <strong>mulai mengatur tugas</strong>.</p>
              </div>
            )}
          </div>
        </div>

        <div className="task-summary-section">
            <div className="task-summary-header">
                <h3 className="task-summary-title"><i className="ri-alarm-line task-summary-icon"></i> Daftar Alarm & Tugas</h3>
                
                <div className="task-controls-wrapper">
                  <div className="task-search-wrapper">
                    <i className="ri-search-line task-search-icon"></i>
                    <input 
                      type="text" 
                      placeholder="Cari tugas..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="task-search-input"
                    />
                  </div>
                  <select 
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="task-filter-select"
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
                  <div className="task-empty-state"> 
                      <i className="ri-calendar-todo-line task-empty-icon"></i>
                      {allTasks.length === 0 ? "Belum ada jadwal yang diset." : "Tidak ada tugas yang cocok dengan pencarian."}
                  </div>
                ) : (
                  filteredTasks.sort((a,b) => a.time.localeCompare(b.time)).map(task => (
                    <div key={task.id} className="task-card" style={{ 
                      borderLeft: `5px solid ${task.priority === "Tinggi" ? "#ef4444" : (task.priority === "Sedang" ? "#f59e0b" : "#3b82f6")}`,
                      opacity: task.completed ? 0.6 : 1,
                      background: task.completed ? "#f1f5f9" : "#f8fafc"
                    }}>
                        <div className="task-card-content">
                            <div className="task-info-group">
                              <input 
                                type="checkbox" 
                                checked={task.completed} 
                                onChange={() => toggleComplete(task.id)}
                                className="task-checkbox"
                              />
                              <div>
                                <h4 style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</h4>
                                <span className="time-tag"><i className="ri-alarm-line"></i> {task.time}</span>
                              </div>
                            </div>
                            <div className="task-actions-group">
                              <button onClick={() => startEdit(task)} className="task-edit-btn" title="Edit"><i className="ri-edit-line" style={{color: "var(--accent-color)"}}></i></button>
                              <button onClick={() => deleteTask(task.id)} className="task-delete-btn" title="Hapus"><i className="ri-delete-bin-line" style={{color: "#ef4444"}}></i></button>
                            </div>
                        </div>
                        <p className="task-desc">{task.description}</p>     
                        <span className="date-tag task-date-tag"><i className="ri-calendar-line"></i> {task.event_date}</span>
                    </div>
                  ))
                )}
            </div>
        </div>
    </div>
  );
};

export default Calendar;
