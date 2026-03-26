<?php
/**
 * Horus - Current session (JSON) — patient module backend
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../../../../ux ui/includes/init.php';

if (!isLoggedIn()) {
    http_response_code(401);
    echo json_encode(['authenticated' => false]);
    exit;
}

echo json_encode([
    'authenticated' => true,
    'user'          => [
        'id'        => (int) $_SESSION['user_id'],
        'full_name' => $_SESSION['full_name'] ?? '',
        'email'     => $_SESSION['email'] ?? '',
        'role'      => $_SESSION['role'] ?? '',
    ],
]);
