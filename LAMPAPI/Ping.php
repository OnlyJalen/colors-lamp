<?php
header("Content-Type: application/json");

$response = [
    "success" => true,
    "message" => "COLORS API is running"
];

echo json_encode($response);
?>
