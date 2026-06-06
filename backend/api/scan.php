<?php
error_reporting(0);
ini_set('display_errors', 0);
ob_start();

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit(); }

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../controllers/ScanController.php';

$db = (new Database())->getConnection();
if (!$db) {
    ob_clean();
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

$controller = new ScanController($db);
$method = $_SERVER['REQUEST_METHOD'];
$response = ["status" => "error", "message" => "Method not allowed"];

switch($method) {
    case 'GET':
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->getHistory($user_id);
        break;
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $controller->saveScan($data);
        break;
    case 'DELETE':
        $id = $_GET['id'] ?? null;
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->deleteScan($id, $user_id);
        break;
}

ob_clean();
echo json_encode($response);
?>