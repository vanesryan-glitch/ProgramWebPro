<?php
header("Content-Type: application/json");
require_once __DIR__ . '/config/Database.php';

$database = new Database();
$db = $database->getConnection();

if ($db) {
    echo json_encode([
        "status" => "success",
        "message" => "Koneksi Database Berhasil!",
        "database" => "smart_noted",
        "server" => "127.0.0.1"
    ]);
} else {
    echo json_encode([
        "status" => "error", 
        "message" => "Koneksi Database GAGAL!",
        "hint" => "Pastikan MySQL di XAMPP sudah START dan database 'smart_noted' sudah dibuat."
    ]);
}
?>