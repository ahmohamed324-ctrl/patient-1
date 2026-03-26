<?php
/**
 * Horus - Doctors Listing & Search
 *
 * Browse and search doctors by specialty, location, name.
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';

$department = trim($_GET['department'] ?? '');
$location = trim($_GET['location'] ?? '');
$name = trim($_GET['name'] ?? '');

$sql = "
    SELECT u.id, u.full_name, dp.specialty, dp.consultation_fee, dp.rating, dp.total_reviews,
           c.name AS clinic_name, c.city, c.zip_code
    FROM users u
    JOIN doctors_profile dp ON u.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE u.role = 'doctor'
";
$params = [];

if ($department) {
    $sql .= " AND dp.specialty LIKE ?";
    $params[] = '%' . $department . '%';
}
if ($location) {
    $sql .= " AND (c.city LIKE ? OR c.zip_code LIKE ?)";
    $params[] = '%' . $location . '%';
    $params[] = '%' . $location . '%';
}
if ($name) {
    $sql .= " AND u.full_name LIKE ?";
    $params[] = '%' . $name . '%';
}

$sql .= " ORDER BY dp.rating DESC";

$stmt = $params ? $pdo->prepare($sql) : $pdo->query($sql);
if ($params) {
    $stmt->execute($params);
}
$doctors = $stmt->fetchAll();

// Group by specialty for display
$bySpecialty = [];
foreach ($doctors as $d) {
    $spec = $d['specialty'] ?: 'General';
    if (!isset($bySpecialty[$spec])) $bySpecialty[$spec] = [];
    $bySpecialty[$spec][] = $d;
}

$pageTitle = 'Find Doctors - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="doctors-page">
    <section class="hero-search">
        <h1>Find the Right Specialist for Your Needs</h1>
        <p>Search our network of qualified healthcare professionals.</p>
        <form method="GET" class="search-form">
            <select name="department">
                <option value="">All Department</option>
                <?php
                $specialties = array_unique(array_column($doctors, 'specialty'));
                foreach ($specialties as $s):
                    if (!$s) continue;
                ?>
                    <option value="<?= htmlspecialchars($s) ?>" <?= $department === $s ? 'selected' : '' ?>><?= htmlspecialchars($s) ?></option>
                <?php endforeach; ?>
            </select>
            <input type="text" name="location" placeholder="Location (City, Zip)" value="<?= htmlspecialchars($location) ?>">
            <input type="text" name="name" placeholder="Doctor name..." value="<?= htmlspecialchars($name) ?>">
            <button type="submit" class="btn btn-primary">Search Specialists</button>
        </form>
    </section>

    <?php foreach ($bySpecialty as $specialty => $list): ?>
    <section class="specialty-section">
        <h2><?= htmlspecialchars($specialty) ?> <a href="/doctors.php?department=<?= urlencode($specialty) ?>">View All +</a></h2>
        <div class="doctor-cards">
            <?php foreach (array_slice($list, 0, 4) as $doc): ?>
            <div class="card doctor-card">
                <h3><?= htmlspecialchars($doc['full_name']) ?></h3>
                <p class="specialty"><?= htmlspecialchars($doc['specialty']) ?></p>
                <p class="rating">★ <?= number_format((float)$doc['rating'], 1) ?> (<?= (int)($doc['total_reviews'] ?? 0) ?> reviews)</p>
                <p><?= htmlspecialchars($doc['clinic_name'] ?? 'N/A') ?></p>
                <p><?= htmlspecialchars($doc['city'] ?? '') ?></p>
                <p class="fee">$<?= number_format((float)$doc['consultation_fee'], 2) ?> per consultation</p>
                <?php if (isLoggedIn() && ($_SESSION['role'] ?? '') === 'patient'): ?>
                    <a href="/book.php?doctor_id=<?= (int)$doc['id'] ?>" class="btn btn-primary">Book Now</a>
                <?php else: ?>
                    <a href="/auth/login.php?t=patient" class="btn btn-primary">Book Now</a>
                <?php endif; ?>
            </div>
            <?php endforeach; ?>
        </div>
    </section>
    <?php endforeach; ?>

    <?php if (empty($doctors)): ?>
        <p>No doctors found. Try adjusting your search.</p>
    <?php endif; ?>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
