<?php
require_once __DIR__ . '/../models/CloudModel.php';

class CloudController {
    private $cloudModel;
    private $upload_dir = __DIR__ . '/../uploads/';

    public function __construct($db) {
        $this->cloudModel = new CloudModel($db);
    }

    public function getFiles($user_id) {
        if (!$user_id) return ["status" => "error", "message" => "User ID required"];
        $result = $this->cloudModel->getAll($user_id);
        $files = [];
        while ($row = $result->fetch_assoc()) {
            // Tambahkan URL lengkap untuk akses file
            $row['url'] = "http://127.0.0.1/tubes-webpro/backend/uploads/" . $row['file_path'];
            $files[] = $row;
        }
        return ["status" => "success", "data" => $files];
    }

    public function uploadFile($user_id, $file) {
        if (!$user_id || !isset($file['name'])) {
            return ["status" => "error", "message" => "Invalid upload request"];
        }

        $file_name = $file['name'];
        $file_tmp = $file['tmp_name'];
        $file_size = $file['size'];
        $file_type = $file['type'];
        
        // Generate nama file unik agar tidak bentrok
        $file_ext = pathinfo($file_name, PATHINFO_EXTENSION);
        $unique_name = uniqid() . "_" . time() . "." . $file_ext;
        $target_path = $this->upload_dir . $unique_name;

        if (move_uploaded_file($file_tmp, $target_path)) {
            if ($this->cloudModel->create($user_id, $file_name, $unique_name, $file_type, $file_size)) {
                return ["status" => "success", "message" => "File berhasil diunggah"];
            }
            return ["status" => "error", "message" => "Gagal menyimpan metadata file"];
        }
        return ["status" => "error", "message" => "Gagal memindahkan file ke folder uploads"];
    }

    public function renameFile($id, $user_id, $new_name) {
        if (!$id || !$user_id || !$new_name) return ["status" => "error", "message" => "Data tidak lengkap"];
        
        if ($this->cloudModel->update($id, $user_id, $new_name)) {
            return ["status" => "success", "message" => "Nama file berhasil diubah"];
        }
        return ["status" => "error", "message" => "Gagal mengubah nama file"];
    }

    public function deleteFile($id, $user_id) {
        $file_data = $this->cloudModel->getById($id, $user_id);
        if ($file_data) {
            $file_path = $this->upload_dir . $file_data['file_path'];
            if (file_exists($file_path)) {
                unlink($file_path);
            }
            if ($this->cloudModel->delete($id, $user_id)) {
                return ["status" => "success", "message" => "File berhasil dihapus"];
            }
        }
        return ["status" => "error", "message" => "File tidak ditemukan atau gagal dihapus"];
    }
}
?>