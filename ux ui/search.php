<?php
/**
 * Horus - Global Search (doctors and clinics)
 */
require __DIR__ . '/includes/init.php';

$q = trim($_GET['q'] ?? '');
$results = ['doctors' => [], 'clinics' => []];

if (strlen($q) >= 2) {
    $like = '%' . $q . '%';
    $stmt = $pdo->prepare("
        SELECT u.id, u.full_name, dp.specialty, dp.consultation_fee, c.name AS clinic_name
        FROM users u
        JOIN doctors_profile dp ON u.id = dp.doctor_id
        LEFT JOIN clinics c ON dp.clinic_id = c.id
        WHERE u.role = 'doctor' AND (u.full_name LIKE ? OR dp.specialty LIKE ?)
    ");
    $stmt->execute([$like, $like]);
    $results['doctors'] = $stmt->fetchAll();

    $stmt = $pdo->prepare("SELECT id, name, city, description FROM clinics WHERE name LIKE ? OR city LIKE ?");
    $stmt->execute([$like, $like]);
    $results['clinics'] = $stmt->fetchAll();
}

$pageTitle = 'Search - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="search-page">
    <h1>Search Results</h1>
    <?php if ($q): ?>
        <p>Results for "<?= htmlspecialchars($q) ?>"</p>
        <h2>Doctors</h2>
        <?php foreach ($results['doctors'] as $d): ?>
            <p><a href="/book.php?doctor_id=<?= $d['id'] ?>"><?= htmlspecialchars($d['full_name']) ?> - <?= htmlspecialchars($d['specialty']) ?></a></p>
        <?php endforeach; ?>
        <?php if (empty($results['doctors'])): ?><p>No doctors found.</p><?php endif; ?>
        <h2>Clinics</h2>
        <?php foreach ($results['clinics'] as $c): ?>
            <p><a href="/clinic.php?id=<?= $c['id'] ?>"><?= htmlspecialchars($c['name']) ?> - <?= htmlspecialchars($c['city']) ?></a></p>
        <?php endforeach; ?>
        <?php if (empty($results['clinics'])): ?><p>No clinics found.</p><?php endif; ?>
    <?php else: ?>
        <p>Enter a search term above.</p>
    <?php endif; ?>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
