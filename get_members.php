<?php
header('Content-Type: application/json');
$conn = new mysqli('localhost', 'root', '', 'cod_clan_db');

$result = $conn->query("SELECT id, username, role, rank, join_date FROM members");
$members = [];
while ($row = $result->fetch_assoc()) {
    $members[] = $row;
}

echo json_encode($members);
$conn->close();
?>