<?php
header('Content-Type: application/json');
$conn = new mysqli('localhost', 'root', '', 'cod_clan_db');

$result = $conn->query("SELECT * FROM events");
$events = [];
while ($row = $result->fetch_assoc()) {
    $events[] = $row;
}

echo json_encode($events);
$conn->close();
?>