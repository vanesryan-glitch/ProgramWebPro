<?php
// register.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(); }

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../controllers/AuthController.php';

$database = new Database();
$db = $database->getConnection();

if (!$db) {
    echo json_encode(["status" => "error", "message" => "Koneksi Database Gagal. Cek XAMPP."]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);
$controller = new AuthController($db);

// Menangkap hasil registrasi
$response = $controller->register($data);

// Jika registrasi gagal di level database, berikan detail errornya
if ($response['status'] === 'error' && strpos($response['message'], 'gagal') !== false) {
    $response['debug_error'] = $db->error; 
}

echo json_encode($response);
?>