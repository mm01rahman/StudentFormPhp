<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}
session_start();

if (!isset($_SESSION['students'])) {
  $_SESSION['students'] = [];
}

echo json_encode(['ok' => true, 'data' => array_values($_SESSION['students'])]);
