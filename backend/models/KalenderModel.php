<?php
class KalenderModel {
    private $conn;
    private $table_name = "kalender";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll($user_id) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE user_id = ? ORDER BY event_date ASC, time ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        return $stmt->get_result();
    }

    public function create($user_id, $title, $description, $event_date, $time, $priority) {
        $query = "INSERT INTO " . $this->table_name . " (user_id, title, description, event_date, time, priority) VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("isssss", $user_id, $title, $description, $event_date, $time, $priority);
        
        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

    public function toggle($id, $user_id) {
        $query = "UPDATE " . $this->table_name . " SET completed = 1 - completed WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("ii", $id, $user_id);
        return $stmt->execute();
    }

    public function update($id, $user_id, $title, $description, $event_date, $time, $priority) {
        $query = "UPDATE " . $this->table_name . " SET title = ?, description = ?, event_date = ?, time = ?, priority = ? WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("sssssii", $title, $description, $event_date, $time, $priority, $id, $user_id);
        return $stmt->execute();
    }

    public function delete($id, $user_id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("ii", $id, $user_id);
        
        if ($stmt->execute()) {
            return true;
        }
        return false;
    }
}
?>