<?php
/**
 * Horus - JSON login (for React / SPA) — patient module backend
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../../../../ux ui/includes/init.php';

if (isLoggedIn()) {
    $config = require __DIR__ . '/../../../../ux ui/config/app.php';
    $role = (string) ($_SESSION['role'] ?? '');
    $redirect = match ($role) {
        'patient' => !empty($config['patient_app_url']) ? $config['patient_app_url'] : '/patient',
        'doctor'  => '/doctor-dashboard',
        'admin'   => '/clinic-dashboard',
        default   => '/',
    };
    echo json_encode([
        'success' => true,
        'user'    => [
            'id'        => (int) $_SESSION['user_id'],
            'full_name' => $_SESSION['full_name'] ?? '',
            'email'     => $_SESSION['email'] ?? '',
            'role'      => $role,
        ],
        'redirect' => $redirect,
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: [];
$email = trim((string) ($input['email'] ?? ''));
$password = (string) ($input['password'] ?? '');
$loginType = $input['login_type'] ?? 'patient';
if (!in_array($loginType, ['patient', 'doctor', 'clinic'], true)) {
    $loginType = 'patient';
}

if ($email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Email and password are required.']);
    exit;
}

$stmt = $pdo->prepare('SELECT id, full_name, email, password_hash, role FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Invalid email or password.']);
    exit;
}

$expectedRole = match ($loginType) {
    'patient' => 'patient',
    'doctor'  => 'doctor',
    'clinic'  => 'admin',
    default   => 'patient',
};

if ($user['role'] !== $expectedRole) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Use the correct login type for this account.']);
    exit;
}

session_regenerate_id(true);
$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['full_name'] = $user['full_name'];
$_SESSION['email'] = $user['email'];
$_SESSION['role'] = $user['role'];

$config = require __DIR__ . '/../../../../ux ui/config/app.php';
$redirect = match ($user['role']) {
    'patient' => !empty($config['patient_app_url']) ? $config['patient_app_url'] : '/patient',
    'doctor'  => '/doctor-dashboard',
    'admin'   => '/clinic-dashboard',
    default   => '/',
};

echo json_encode([
    'success' => true,
    'user'    => [
        'id'        => (int) $user['id'],
        'full_name' => $user['full_name'],
        'email'     => $user['email'],
        'role'      => $user['role'],
    ],
    'redirect' => $redirect,
]);
