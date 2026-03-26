<?php
/**
 * Horus - Bootstrap / Initialization
 *
 * Load this file at the top of every page.
 * Starts session, loads config, provides $pdo.
 */

declare(strict_types=1);

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Load configuration
$config = require __DIR__ . '/../config/app.php';
date_default_timezone_set($config['timezone'] ?? 'UTC');

// Enable CORS for API routes when appropriate (helps local dev with separate frontends)
$requestUri = $_SERVER['REQUEST_URI'] ?? '';
$isApiPath = str_contains((string) $requestUri, '/api/');
if ($isApiPath) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = $config['cors_origins'] ?? [];
    $sendOrigin = '';
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        $sendOrigin = $origin;
    } elseif (!empty($allowed)) {
        $sendOrigin = $allowed[0];
    } else {
        $sendOrigin = $config['url'] ?? 'http://localhost';
    }
    header('Access-Control-Allow-Origin: ' . $sendOrigin);
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE');
    header('Access-Control-Allow-Headers: Content-Type, X-Requested-With, Accept');
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

// Database connection (available as $pdo)
require __DIR__ . '/../config/database.php';

// Auth helpers (requireAuth, isLoggedIn, getDashboardPath, etc.)
require __DIR__ . '/auth.php';
