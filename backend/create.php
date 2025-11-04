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

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

function clean($v) { return trim((string)($v ?? '')); }

$name      = clean($_POST['name'] ?? '');
$email     = clean($_POST['email'] ?? '');
$studentId = clean($_POST['studentId'] ?? '');
$batch     = clean($_POST['batch'] ?? '');

if ($name === '' || $email === '' || $studentId === '' || $batch === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'All fields are required']);
  exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Invalid email address']);
  exit;
}

if (!isset($_SESSION['students'])) {
  $_SESSION['students'] = [];
}

foreach ($_SESSION['students'] as $r) {
  if (strcasecmp($r['student_id'], $studentId) === 0) {
    http_response_code(409);
    echo json_encode(['ok' => false, 'error' => 'This Student ID already exists']);
    exit;
  }
}

$new = [
  'id'         => (int) round(microtime(true) * 1000),
  'name'       => $name,
  'email'      => $email,
  'student_id' => $studentId,
  'batch'      => $batch,
  'created_at' => date('c'),
];

array_unshift($_SESSION['students'], $new);

echo json_encode(['ok' => true, 'id' => $new['id']]);
