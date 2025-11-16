<?php
header('Content-Type: application/json');
$conn = new mysqli('localhost', 'root', '', 'cod_clan_db');

$result = $conn->query("SELECT * FROM leaderboard");
$leaderboard = [];
while ($row = $result->fetch_assoc()) {
    $leaderboard[] = $row;
}

echo json_encode($leaderboard);
$conn->close();
?>