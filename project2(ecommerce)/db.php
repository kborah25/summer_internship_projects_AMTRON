<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "fresh_market";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Database Connection Failed: " . $conn->connect_error]));
}
?>
