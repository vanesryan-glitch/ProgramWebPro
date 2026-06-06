<?php
error_reporting(0);
ini_set('display_errors', 0);
ob_start();

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    ob_end_clean();
    exit();
}

require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../controllers/CloudController.php';

$db = (new Database())->getConnection();
if (!$db) {
    ob_clean();
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

$controller = new CloudController($db);
$method = $_SERVER['REQUEST_METHOD'];
$response = ["status" => "error", "message" => "Method not allowed"];

switch($method) {
    case 'GET':
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->getFiles($user_id);
        break;

    case 'POST':
        $user_id = $_POST['user_id'] ?? null;
        $file = $_FILES['file'] ?? null;
        $response = $controller->uploadFile($user_id, $file);
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"), true);
        $response = $controller->renameFile($data['id'], $data['user_id'], $data['file_name']);
        break;

    case 'DELETE':
        $id = $_GET['id'] ?? null;
        $user_id = $_GET['user_id'] ?? null;
        $response = $controller->deleteFile($id, $user_id);
        break;
}

ob_clean();
echo json_encode($response);
?>