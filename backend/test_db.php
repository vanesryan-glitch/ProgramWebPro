<?php
header("Content-Type: application/json");
require_once __DIR__ . '/config/Database.php';

$database = new Database();
$db = $database->getConnection();

if ($db) {
    echo json_encode([
        "status" => "success",
        "message" => "Koneksi Database Berhasil!",
        "database" => $database->getDbName(),
        "host" => $database->getHost()
    ]);
} else {
    echo json_encode([
        "status" => "error", 
        "message" => "Koneksi Database GAGAL!",
        "hint" => "Pastikan kredensial di config/Database.php sudah benar dan database tujuan mengizinkan koneksi."
    ]);
}
?>