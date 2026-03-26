<?php
/**
 * Horus - Single Clinic View
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
if (!$id) {
    header('Location: /clinics.php');
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM clinics WHERE id = ?');
$stmt->execute([$id]);
$clinic = $stmt->fetch();

if (!$clinic) {
    header('Location: /clinics.php');
    exit;
}

// Doctors at this clinic
$stmt = $pdo->prepare("
    SELECT u.id, u.full_name, dp.specialty, dp.consultation_fee, dp.rating
    FROM users u
    JOIN doctors_profile dp ON u.id = dp.doctor_id
    WHERE dp.clinic_id = ?
");
$stmt->execute([$id]);
$doctors = $stmt->fetchAll();

$pageTitle = $clinic['name'] . ' - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="clinic-page">
    <h1><?= htmlspecialchars($clinic['name']) ?></h1>
    <p><?= htmlspecialchars($clinic['description'] ?? '') ?></p>
    <p><strong>Address:</strong> <?= htmlspecialchars($clinic['address']) ?>, <?= htmlspecialchars($clinic['city']) ?></p>
    <?php if ($clinic['phone']): ?>
        <p><strong>Phone:</strong> <?= htmlspecialchars($clinic['phone']) ?></p>
    <?php endif; ?>

    <h2>Doctors at this clinic</h2>
    <div class="doctor-cards">
        <?php foreach ($doctors as $d): ?>
            <div class="card doctor-card">
                <h3><?= htmlspecialchars($d['full_name']) ?></h3>
                <p><?= htmlspecialchars($d['specialty']) ?></p>
                <p>★ <?= number_format((float)$d['rating'], 1) ?> · $<?= number_format((float)$d['consultation_fee'], 0) ?></p>
                <?php if (isLoggedIn() && ($_SESSION['role'] ?? '') === 'patient'): ?>
                    <a href="/book.php?doctor_id=<?= (int)$d['id'] ?>" class="btn btn-primary">Book Now</a>
                <?php endif; ?>
            </div>
        <?php endforeach; ?>
    </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
