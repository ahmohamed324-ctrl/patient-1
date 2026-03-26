<?php
/**
 * Horus - Clinics Listing
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';

$stmt = $pdo->query('SELECT * FROM clinics ORDER BY name');
$clinics = $stmt->fetchAll();

$pageTitle = 'Clinics - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="clinics-page">
    <h1>Featured Clinics</h1>
    <p>Top-rated medical facilities near you</p>
    <div class="card-grid">
        <?php foreach ($clinics as $c): ?>
            <div class="card clinic-card">
                <h3><?= htmlspecialchars($c['name']) ?></h3>
                <p><?= htmlspecialchars($c['description'] ?? '') ?></p>
                <p class="location"><?= htmlspecialchars($c['city']) ?>, <?= htmlspecialchars($c['address']) ?></p>
                <a href="/clinic.php?id=<?= (int)$c['id'] ?>" class="btn btn-secondary">View Clinic</a>
            </div>
        <?php endforeach; ?>
        <?php if (empty($clinics)): ?>
            <p>No clinics available.</p>
        <?php endif; ?>
    </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
