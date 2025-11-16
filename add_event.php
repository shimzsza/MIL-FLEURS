<?php
header('Content-Type: application/json');
session_start();

// Check if admin is logged in
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'cod_clan_db');

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'DB connection failed']));
}

$data = json_decode(file_get_contents('php://input'), true);
$event_name = trim($data['event_name']);
$date = $data['date'];
$description = trim($data['description']);

if (empty($event_name) || empty($date) || empty($description)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

$stmt = $conn->prepare("INSERT INTO events (event_name, date, description) VALUES (?, ?, ?)");
$stmt->bind_param('sss', $event_name, $date, $description);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Event added successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to add event']);
}

$stmt->close();
$conn->close();
?>
