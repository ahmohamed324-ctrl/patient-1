<?php
/**
 * Horus - Booking Confirmed Success Page
 *
 * Displays appointment summary after successful booking.
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';
requireAuth();

$appointmentId = isset($_GET['id']) ? (int) $_GET['id'] : 0;
if (!$appointmentId) {
    header('Location: /dashboard/patient.php');
    exit;
}

// Fetch appointment - ensure it belongs to current user (patient)
$stmt = $pdo->prepare("
    SELECT a.id, a.appointment_time, a.appointment_type, a.consultation_fee, a.service_fee,
           doc.full_name AS doctor_name, dp.specialty AS department,
           c.name AS clinic_name, c.address, c.city
    FROM appointments a
    JOIN users doc ON a.doctor_id = doc.id
    LEFT JOIN doctors_profile dp ON doc.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE a.id = ? AND a.patient_id = ?
");
$stmt->execute([$appointmentId, $_SESSION['user_id']]);
$appointment = $stmt->fetch();

if (!$appointment) {
    header('Location: /dashboard/patient.php');
    exit;
}

$refNumber = 'HOR-' . $appointment['id'] . '-' . date('y', strtotime($appointment['appointment_time']));
$pageTitle = 'Booking Confirmed - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="success-page">
    <div class="success-icon">✓</div>
    <h1>Booking Confirmed!</h1>
    <p>Your medical reservation has been successfully scheduled.</p>

    <div class="appointment-summary-card">
        <h3>Appointment Summary</h3>
        <p><strong>Ref:</strong> <?= htmlspecialchars($refNumber) ?></p>
        <p><strong>Doctor:</strong> <?= htmlspecialchars($appointment['doctor_name']) ?></p>
        <p><strong>Department:</strong> <?= htmlspecialchars($appointment['department'] ?? 'N/A') ?></p>
        <p><strong>Date:</strong> <?= date('l, M j, Y', strtotime($appointment['appointment_time'])) ?></p>
        <p><strong>Time:</strong> <?= date('g:i A', strtotime($appointment['appointment_time'])) ?></p>
        <?php if (!empty($appointment['clinic_name'])): ?>
            <p><strong>Location:</strong> <?= htmlspecialchars($appointment['clinic_name']) ?>, <?= htmlspecialchars($appointment['city'] ?? '') ?></p>
        <?php endif; ?>
    </div>

    <section class="whats-next">
        <h3>What's next?</h3>
        <ol>
            <li>Please arrive 15 minutes early for check-in and registration.</li>
            <li>Bring your valid ID card and any previous medical reports.</li>
            <li>A confirmation email has been sent to your registered address.</li>
        </ol>
    </section>

    <div class="success-actions">
        <a href="/dashboard/patient.php" class="btn btn-primary">View All</a>
        <a href="/" class="btn btn-secondary">Home</a>
    </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
