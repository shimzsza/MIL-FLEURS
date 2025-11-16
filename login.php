<?php
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

$password = $data["password"];

// TEMP ADMIN PASSWORD
$admin_password = "admin123";

if ($password === $admin_password) {
    echo json_encode(["success" => true, "message" => "Login successful"]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid password"]);
}
?>
