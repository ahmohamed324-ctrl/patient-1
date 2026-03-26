<?php
/**
 * Horus - Patient Dashboard
 *
 * Patients can view featured clinics, specialists, and book appointments.
 * RBAC: Only users with 'patient' role can access.
 */

declare(strict_types=1);

require __DIR__ . '/../includes/init.php';
requireRole('patient');

$appCfg = require __DIR__ . '/../config/app.php';
if (!empty($appCfg['patient_app_url'])) {
    header('Location: ' . $appCfg['patient_app_url']);
    exit;
}

$pageTitle = 'Patient Dashboard - Horus';
$patientName = $_SESSION['full_name'] ?? 'Patient';
$config = require __DIR__ . '/../config/app.php';

// Featured clinics
$stmt = $pdo->query('SELECT * FROM clinics ORDER BY id LIMIT 3');
$featuredClinics = $stmt->fetchAll();

// Featured doctors with profile and clinic info
$stmt = $pdo->query("
    SELECT u.id, u.full_name, dp.specialty, dp.consultation_fee, dp.rating, dp.total_reviews, c.name AS clinic_name, c.city
    FROM users u
    JOIN doctors_profile dp ON u.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE u.role = 'doctor'
    ORDER BY dp.rating DESC
    LIMIT 4
");
$featuredDoctors = $stmt->fetchAll();

require __DIR__ . '/../includes/header.php';
?>
<div class="dashboard patient-dashboard">
    <section class="welcome-banner">
        <h1>Welcome back, <?= htmlspecialchars($patientName) ?></h1>
        <p>Find the best medical care and manage your health records in one seamless place.</p>
        <a href="/doctors.php" class="btn btn-primary">
            <span class="btn-icon">&#128197;</span> Book an Appointment
        </a>
    </section>

    <section class="feature-cards">
        <div class="feature-card">
            <h3>Top Doctors</h3>
            <p>Consult with the highest-rated specialists in your region.</p>
            <a href="/doctors.php">Browse Experts &rarr;</a>
        </div>
        <div class="feature-card">
            <h3>Instant Booking</h3>
            <p>Skip the queue and book your consultation in under 2 minutes.</p>
        </div>
        <div class="feature-card">
            <h3>Secure Records</h3>
            <p>Access your HIPAA-compliant medical history anytime, anywhere.</p>
            <a href="/dashboard/patient.php#records">View Records &rarr;</a>
        </div>
    </section>

    <section class="featured-section">
        <h2>Featured Clinics</h2>
        <p class="section-subtitle">Top-rated medical facilities near you</p>
        <a href="/clinics.php" class="see-all">See All</a>
        <div class="card-grid">
            <?php foreach ($featuredClinics as $clinic): ?>
                <div class="card clinic-card">
                    <h3><?= htmlspecialchars($clinic['name']) ?></h3>
                    <p><?= htmlspecialchars($clinic['description'] ?? '') ?></p>
                    <p class="location"><?= htmlspecialchars($clinic['city']) ?></p>
                    <a href="/clinic.php?id=<?= (int)$clinic['id'] ?>" class="btn btn-secondary">View Clinic</a>
                </div>
            <?php endforeach; ?>
            <?php if (empty($featuredClinics)): ?>
                <p>No clinics available yet.</p>
            <?php endif; ?>
        </div>
    </section>

    <section class="featured-section">
        <h2>Featured Specialists</h2>
        <p class="section-subtitle">Highly recommended based on your recent activity</p>
        <a href="/doctors.php" class="see-all">See All</a>
        <div class="card-grid doctors-grid">
            <?php foreach ($featuredDoctors as $doctor): ?>
                <div class="card doctor-card">
                    <span class="rating">★ <?= number_format((float)$doctor['rating'], 1) ?></span>
                    <h3><?= htmlspecialchars($doctor['full_name']) ?></h3>
                    <p class="specialty"><?= htmlspecialchars(strtoupper($doctor['specialty'])) ?></p>
                    <p><?= htmlspecialchars($doctor['clinic_name'] ?? 'N/A') ?> · <?= htmlspecialchars($doctor['city'] ?? '') ?></p>
                    <p class="fee">$<?= number_format((float)$doctor['consultation_fee'], 0) ?></p>
                    <a href="/book.php?doctor_id=<?= (int)$doctor['id'] ?>" class="btn btn-primary">Book Now</a>
                </div>
            <?php endforeach; ?>
            <?php if (empty($featuredDoctors)): ?>
                <p>No doctors available yet. Contact admin to add doctors.</p>
            <?php endif; ?>
        </div>
    </section>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
