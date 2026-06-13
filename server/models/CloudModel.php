<?php
class CloudModel {
    private $conn;
    private $table = "cloud_storage";

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll($user_id) {
        $query = "SELECT * FROM " . $this->table . " WHERE user_id = ? ORDER BY uploaded_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        return $stmt->get_result();
    }

    public function create($user_id, $file_name, $file_path, $file_type, $file_size) {
        $query = "INSERT INTO " . $this->table . " (user_id, file_name, file_path, file_type, file_size) VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("isssi", $user_id, $file_name, $file_path, $file_type, $file_size);
        return $stmt->execute();
    }

    public function getById($id, $user_id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = ? AND user_id = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("ii", $id, $user_id);
        $stmt->execute();
        return $stmt->get_result()->fetch_assoc();
    }

    public function update($id, $user_id, $file_name) {
        $query = "UPDATE " . $this->table . " SET file_name = ? WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("sii", $file_name, $id, $user_id);
        return $stmt->execute();
    }

    public function delete($id, $user_id) {
        $query = "DELETE FROM " . $this->table . " WHERE id = ? AND user_id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("ii", $id, $user_id);
        return $stmt->execute();
    }
}
?>