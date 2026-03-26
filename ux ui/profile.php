<?php
require __DIR__ . '/includes/init.php';
requireAuth();

$stmt = $pdo->prepare('SELECT id, full_name, email, role, phone, created_at FROM users WHERE id = ?');
$stmt->execute([$_SESSION['user_id']]);
$user = $stmt->fetch();

$pageTitle = 'Profile - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="profile-page">
    <h1>Profile</h1>
    <p><strong>Name:</strong> <?= htmlspecialchars($user['full_name']) ?></p>
    <p><strong>Email:</strong> <?= htmlspecialchars($user['email']) ?></p>
    <p><strong>Role:</strong> <?= htmlspecialchars($user['role']) ?></p>
    <p><strong>Member since:</strong> <?= date('F j, Y', strtotime($user['created_at'])) ?></p>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
