<?php
header('Content-Type: application/json');
$conn = new mysqli('localhost', 'root', '', 'cod_clan_db'); // Adjust credentials if needed

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'DB connection failed']));
}

$data = json_decode(file_get_contents('php://input'), true);
$username = $data['username'];
$password = password_hash($data['password'], PASSWORD_DEFAULT);
$role = $data['role'];
$rank = $data['rank'];
$join_date = $data['join_date'];

$stmt = $conn->prepare("INSERT INTO members (username, password, role, rank, join_date) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param('sssss', $username, $password, $role, $rank, $join_date);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Registered successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Registration failed']);
}

$stmt->close();
$conn->close();
?>