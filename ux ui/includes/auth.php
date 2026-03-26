<?php
/**
 * Horus - Authentication & RBAC Helpers
 *
 * Functions for role-based access control.
 * Include after init.php
 */

declare(strict_types=1);

/**
 * Check if user is logged in.
 */
function isLoggedIn(): bool
{
    return isset($_SESSION['user_id']);
}

/**
 * Detect if the client expects JSON (AJAX / API calls).
 */
function wantsJson(): bool
{
    if (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower((string)$_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest') {
        return true;
    }
    if (!empty($_SERVER['HTTP_ACCEPT']) && str_contains((string)$_SERVER['HTTP_ACCEPT'], 'application/json')) {
        return true;
    }
    if (!empty($_SERVER['CONTENT_TYPE']) && str_contains((string)$_SERVER['CONTENT_TYPE'], 'application/json')) {
        return true;
    }
    return false;
}

/**
 * Require authenticated user. Redirect to login if not.
 */
function requireAuth(): void
{
    if (!isLoggedIn()) {
        if (wantsJson()) {
            http_response_code(401);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Authentication required']);
            exit;
        }
        header('Location: /auth/login.php');
        exit;
    }
}

/**
 * Require specific role. Redirect to appropriate dashboard or login.
 *
 * @param string|array $allowedRoles Single role or array of roles
 */
function requireRole(string|array $allowedRoles): void
{
    requireAuth();
    $roles = is_array($allowedRoles) ? $allowedRoles : [$allowedRoles];
    if (!in_array($_SESSION['role'] ?? '', $roles, true)) {
        if (wantsJson()) {
            http_response_code(403);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Insufficient privileges']);
            exit;
        }
        header('Location: ' . getDashboardPath($_SESSION['role'] ?? ''));
        exit;
    }
}

/**
 * Get dashboard path for role.
 */
function getDashboardPath(string $role): string
{
    return match ($role) {
        'patient' => '/dashboard/patient.php',
        'doctor'  => '/dashboard/doctor.php',
        'admin'   => '/dashboard/admin.php',
        default   => '/auth/login.php',
    };
}

/**
 * Redirect logged-in users away from login/register.
 */
function redirectIfLoggedIn(): void
{
    if (isLoggedIn()) {
        header('Location: ' . getDashboardPath($_SESSION['role'] ?? 'patient'));
        exit;
    }
}
