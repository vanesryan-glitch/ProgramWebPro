<?php
require_once __DIR__ . '/../models/ScanModel.php';

class ScanController {
    private $scanModel;

    public function __construct($db) {
        $this->scanModel = new ScanModel($db);
    }

    public function getHistory($user_id) {
        $result = $this->scanModel->getAll($user_id);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        return ["status" => "success", "data" => $data];
    }

    public function saveScan($data) {
        if (empty($data['user_id']) || empty($data['title']) || empty($data['scanned_text'])) {
            return ["status" => "error", "message" => "Data scan tidak lengkap"];
        }

        if ($this->scanModel->create($data['user_id'], $data['title'], $data['scanned_text'])) {
            return ["status" => "success", "message" => "Hasil scan berhasil disimpan ke catatan"];
        }
        return ["status" => "error", "message" => "Gagal menyimpan hasil scan"];
    }

    public function deleteScan($id, $user_id) {
        if ($this->scanModel->delete($id, $user_id)) {
            return ["status" => "success", "message" => "Data scan berhasil dihapus"];
        }
        return ["status" => "error", "message" => "Gagal menghapus data scan"];
    }
}
?>