<?php
/**
 * Horus - Shared Header
 *
 * Include after init.php and auth checks.
 * Uses $pageTitle if set before include.
 */
$pageTitle = $pageTitle ?? 'Horus Medical Reservation';
$currentUser = $_SESSION['full_name'] ?? 'Guest';
$userRole = $_SESSION['role'] ?? '';
$userId = $_SESSION['user_id'] ?? null;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($pageTitle) ?></title>
    <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
    <header class="site-header">
        <div class="header-inner">
            <a href="/" class="logo">
                <span class="logo-icon">&#9776;</span>
                <span>Horus</span>
            </a>
            <form action="/search.php" method="GET" class="header-search">
                <input type="search" name="q" placeholder="Search doctors or clinics..." value="<?= htmlspecialchars($_GET['q'] ?? '') ?>">
            </form>
            <nav class="main-nav">
                <a href="/">Home</a>
                <a href="/doctors.php">Doctors</a>
                <a href="/clinics.php">Clinics</a>
                <?php if (isLoggedIn()): ?>
                    <a href="/profile.php">Profile</a>
                    <a href="<?= getDashboardPath($userRole) ?>">My Records</a>
                    <div class="user-info">
                        <span><?= htmlspecialchars($currentUser) ?></span>
                        <?php if ($userId): ?>
                            <span class="user-id">ID: #HOR-<?= str_pad((string)$userId, 5, '0', STR_PAD_LEFT) ?></span>
                        <?php endif; ?>
                    </div>
                    <a href="/auth/logout.php" class="btn-logout">Logout</a>
                <?php else: ?>
                    <a href="/auth/login.php">Login</a>
                <?php endif; ?>
            </nav>
        </div>
    </header>
    <main class="main-content">
