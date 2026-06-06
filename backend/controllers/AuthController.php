<?php
require_once __DIR__ . '/../models/AuthModel.php';

class AuthController {
    private $authModel;

    public function __construct($db) {
        $this->authModel = new AuthModel($db);
    }

    public function login($data) {
        if (empty($data['email']) || empty($data['password'])) {
            return ["status" => "error", "message" => "Email dan password wajib diisi"];
        }

        $user = $this->authModel->findByEmail($data['email']);
        if ($user && password_verify($data['password'], $user['password'])) {
            unset($user['password']);
            return ["status" => "success", "data" => $user]; // Data user termasuk role
        }
        return ["status" => "error", "message" => "Email atau password salah"];
    }

    public function register($data) {
        if (empty($data['username']) || empty($data['email']) || empty($data['password'])) {
            return ["status" => "error", "message" => "Semua kolom wajib diisi"];
        }

        if ($this->authModel->checkExists($data['username'], $data['email'])) {
            return ["status" => "error", "message" => "Username atau Email sudah terdaftar"];
        }

        if ($this->authModel->register($data['username'], $data['email'], $data['password'])) {
            return ["status" => "success", "message" => "Registrasi berhasil"];
        }
        return ["status" => "error", "message" => "Registrasi gagal"];
    }
}
?>