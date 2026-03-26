<?php
/**
 * Horus - Home Page
 *
 * Redirects logged-in users to their dashboard.
 * Guests see landing or redirect to login.
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';

if (isLoggedIn()) {
    header('Location: ' . getDashboardPath($_SESSION['role'] ?? 'patient'));
    exit;
}

// Guest landing - redirect to login or show minimal landing
header('Location: /auth/login.php');
exit;
