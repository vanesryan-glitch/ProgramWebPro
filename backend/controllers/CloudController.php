<?php
require_once __DIR__ . '/../models/CloudModel.php';

class CloudController
{
    private $cloudModel;
    private $upload_dir;

    public function __construct($db)
    {
        $this->cloudModel = new CloudModel($db);
        // Mengatur base path uploads yang aman secara relatif di hosting
        $this->upload_dir = dirname(__DIR__) . '/uploads/';

        // AUTO-FIX: Membuat folder 'uploads' secara otomatis jika belum ada di server
        if (!file_exists($this->upload_dir)) {
            mkdir($this->upload_dir, 0755, true);
        }
    }

    public function getFiles($user_id)
    {
        if (!$user_id) return ["status" => "error", "message" => "User ID required"];

        $result = $this->cloudModel->getAll($user_id);
        $files = [];
        $api_dir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME']));
        $backend_dir = dirname($api_dir);
        $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
        $origin = $protocol . '://' . $_SERVER['HTTP_HOST'];

        // VALIDASI: Mencegah error crash jika table kosong / query mengembalikan null
        if ($result && $result->num_rows > 0) {
            while ($row = $result->fetch_assoc()) {
                // Mengikuti lokasi backend, baik di root hosting maupun subfolder localhost.
                $row['url'] = $origin . $backend_dir . "/uploads/" . rawurlencode($row['file_path']);
                $files[] = $row;
            }
        }

        return ["status" => "success", "data" => $files];
    }

    public function uploadFile($user_id, $file)
    {
        if (!$user_id || !isset($file['name']) || $file['error'] !== UPLOAD_ERR_OK) {
            return ["status" => "error", "message" => "Invalid upload request atau file terlalu besar"];
        }

        $file_name = $file['name'];
        $file_tmp = $file['tmp_name'];
        $file_size = $file['size'];
        $file_type = $file['type'];

        // Generate nama file unik agar tidak bentrok di folder hosting
        $file_ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));
        $blocked_extensions = ['php', 'php3', 'php4', 'php5', 'php7', 'php8', 'phtml', 'phar', 'htaccess'];
        if (in_array($file_ext, $blocked_extensions, true)) {
            return ["status" => "error", "message" => "Jenis file ini tidak diizinkan"];
        }

        $unique_name = uniqid() . "_" . time() . "." . $file_ext;
        $target_path = $this->upload_dir . $unique_name;

        // Proses pemindahan file dari temp server ke folder uploads htdocs
        if (move_uploaded_file($file_tmp, $target_path)) {
            if ($this->cloudModel->create($user_id, $file_name, $unique_name, $file_type, $file_size)) {
                return ["status" => "success", "message" => "File berhasil diunggah"];
            }
            // Hapus file fisik jika query database gagal agar tidak menumpuk sampah di hosting
            if (file_exists($target_path)) {
                unlink($target_path);
            }
            return ["status" => "error", "message" => "Gagal menyimpan metadata file ke database"];
        }
        return ["status" => "error", "message" => "Gagal memindahkan file ke folder uploads hosting"];
    }

    public function renameFile($id, $user_id, $new_name)
    {
        if (!$id || !$user_id || !$new_name) return ["status" => "error", "message" => "Data tidak lengkap"];

        if ($this->cloudModel->update($id, $user_id, $new_name)) {
            return ["status" => "success", "message" => "Nama file berhasil diubah"];
        }
        return ["status" => "error", "message" => "Gagal mengubah nama file"];
    }

    public function deleteFile($id, $user_id)
    {
        $file_data = $this->cloudModel->getById($id, $user_id);
        if ($file_data) {
            $file_path = $this->upload_dir . $file_data['file_path'];
            // Hapus file fisik dari file manager hosting
            if (file_exists($file_path)) {
                unlink($file_path);
            }
            // Hapus data log metadata dari SQL
            if ($this->cloudModel->delete($id, $user_id)) {
                return ["status" => "success", "message" => "File berhasil dihapus"];
            }
        }
        return ["status" => "error", "message" => "File tidak ditemukan atau gagal dihapus"];
    }
}
?>
