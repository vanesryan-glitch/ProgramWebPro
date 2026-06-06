<?php
// kalender.php
error_reporting(0);
ini_set('display_errors', 0);
ob_start();

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, PATCH, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    ob_end_clean();
    exit();
}

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../controllers/KalenderController.php';

$db = (new Database())->getConnection();
if (!$db) {
    ob_clean();
    echo json_encode(["status" => "error", "message" => "Database tidak aktif atau belum dibuat"]);
    exit();
}

$controller = new KalenderController($db);
$method = $_SERVER['REQUEST_METHOD'];

$response = ["status" => "error", "message" => "Method not allowed"];

switch($method) {
    case 'GET':
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->getKalender($user_id);
        break;
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $controller->addKalender($data);
        break;
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $controller->updateKalender($data);
        break;
    case 'PATCH':
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $controller->toggleKalender($data['id'], $data['user_id']);
        break;
    case 'DELETE':
        $id = $_GET['id'] ?? null;
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->deleteKalender($id, $user_id);
        break;
}

ob_clean();
echo json_encode($response);
?>