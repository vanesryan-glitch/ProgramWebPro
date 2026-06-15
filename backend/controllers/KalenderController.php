



<?php
require_once __DIR__ . '/../models/KalenderModel.php';

class KalenderController {
    private $db;
    private $kalenderModel;

    public function __construct($db) {
        $this->db = $db;
        $this->kalenderModel = new KalenderModel($db);
    }

    public function getKalender($user_id) {
        if (!$user_id) return ["status" => "error", "message" => "User ID required"];

        $result = $this->kalenderModel->getAll($user_id);
        $events = [];
        
        // FIX: Validasi ketat jika data kueri kosong/null agar InfinityFree tidak crash
        if ($result && $result->num_rows > 0) {
            while ($row = $result->fetch_assoc()) {
                $events[] = $row;
            }
        }
        
        return ["status" => "success", "data" => $events];
    }

    public function addKalender($data) {
        if (!isset($data['user_id']) || !isset($data['title']) || !isset($data['event_date'])) {
            return ["status" => "error", "message" => "Data tidak lengkap"];
        }

        $res = $this->kalenderModel->create(
            $data['user_id'], 
            $data['title'], 
            $data['description'] ?? '', 
            $data['event_date'],
            $data['time'] ?? '00:00',
            $data['priority'] ?? 'Sedang'
        );
        if ($res) {
            return ["status" => "success", "message" => "Berhasil menambah jadwal"];
        }
        return ["status" => "error", "message" => "Gagal menambah jadwal"];
    }

    public function toggleKalender($id, $user_id) {
        if (!$id || !$user_id) return ["status" => "error", "message" => "Data tidak lengkap"];

        $res = $this->kalenderModel->toggle($id, $user_id);
        if ($res) {
            return ["status" => "success", "message" => "Status diperbarui"];
        }
        return ["status" => "error", "message" => "Gagal memperbarui status"];
    }

    public function updateKalender($data) {
        if (!isset($data['id']) || !isset($data['user_id']) || !isset($data['title']) || !isset($data['event_date'])) {
            return ["status" => "error", "message" => "Data tidak lengkap"];
        }

        $res = $this->kalenderModel->update(
            $data['id'],
            $data['user_id'],
            $data['title'],
            $data['description'] ?? '',
            $data['event_date'],
            $data['time'] ?? '00:00',
            $data['priority'] ?? 'Sedang'
        );

        if ($res) {
            return ["status" => "success", "message" => "Berhasil memperbarui jadwal"];
        }
        return ["status" => "error", "message" => "Gagal memperbarui jadwal"];
    }

    public function deleteKalender($id, $user_id) {
        if (!$id || !$user_id) return ["status" => "error", "message" => "Data tidak lengkap"];

        $res = $this->kalenderModel->delete($id, $user_id);
        if ($res) {
            return ["status" => "success", "message" => "Berhasil menghapus jadwal"];
        }
        return ["status" => "error", "message" => "Gagal menghapus jadwal"];
    }
}
?>







