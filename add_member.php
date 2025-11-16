<?php
header('Content-Type: application/json');
session_start();

// Check if admin is logged in (you might want to implement proper session management)
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'cod_clan_db');

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'DB connection failed']));
}

$data = json_decode(file_get_contents('php://input'), true);
$username = trim($data['username']);
$password = password_hash($data['password'], PASSWORD_DEFAULT);
$role = trim($data['role']);
$rank = trim($data['rank']);
$join_date = $data['join_date'];

if (empty($username) || empty($password) || empty($role) || empty($rank) || empty($join_date)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

$stmt = $conn->prepare("INSERT INTO members (username, password, role, rank, join_date) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param('sssss', $username, $password, $role, $rank, $join_date);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Member added successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to add member']);
}

$stmt->close();
$conn->close();
?>
