<?php
/**
 * Horus - Doctor Dashboard
 *
 * Doctors can view their own appointment list.
 * RBAC: Only users with 'doctor' role can access.
 */

declare(strict_types=1);

require __DIR__ . '/../includes/init.php';
requireRole('doctor');

$pageTitle = 'Doctor Dashboard - Horus';
$doctorId = (int) $_SESSION['user_id'];

// Fetch doctor's upcoming appointments (only where doctor_id matches session)
$stmt = $pdo->prepare("
    SELECT a.id, a.appointment_time, a.status, a.appointment_type,
           u.full_name AS patient_name, u.email AS patient_email
    FROM appointments a
    JOIN users u ON a.patient_id = u.id
    WHERE a.doctor_id = ?
    ORDER BY a.appointment_time ASC
");
$stmt->execute([$doctorId]);
$appointments = $stmt->fetchAll();

// Separate upcoming vs past
$upcoming = [];
$past = [];
$now = date('Y-m-d H:i:s');
foreach ($appointments as $apt) {
    if ($apt['appointment_time'] >= $now && $apt['status'] === 'scheduled') {
        $upcoming[] = $apt;
    } else {
        $past[] = $apt;
    }
}

require __DIR__ . '/../includes/header.php';
?>
<div class="dashboard doctor-dashboard">
    <h1>Doctor Dashboard</h1>
    <p>Manage your appointments and schedule.</p>

    <section class="appointments-section">
        <h2>Upcoming Appointments</h2>
        <?php if (empty($upcoming)): ?>
            <p>No upcoming appointments.</p>
        <?php else: ?>
            <table class="appointments-table">
                <thead>
                    <tr>
                        <th>Ref</th>
                        <th>Patient</th>
                        <th>Date & Time</th>
                        <th>Type</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($upcoming as $apt): ?>
                        <tr>
                            <td>HOR-<?= $apt['id'] ?>-<?= date('y', strtotime($apt['appointment_time'])) ?></td>
                            <td><?= htmlspecialchars($apt['patient_name']) ?></td>
                            <td><?= date('l, M j, Y g:i A', strtotime($apt['appointment_time'])) ?></td>
                            <td><?= htmlspecialchars($apt['appointment_type']) ?></td>
                            <td><span class="status scheduled"><?= htmlspecialchars($apt['status']) ?></span></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </section>

    <section class="appointments-section">
        <h2>Past Appointments</h2>
        <?php if (empty($past)): ?>
            <p>No past appointments.</p>
        <?php else: ?>
            <table class="appointments-table">
                <thead>
                    <tr>
                        <th>Ref</th>
                        <th>Patient</th>
                        <th>Date & Time</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach (array_slice($past, 0, 10) as $apt): ?>
                        <tr>
                            <td>HOR-<?= $apt['id'] ?>-<?= date('y', strtotime($apt['appointment_time'])) ?></td>
                            <td><?= htmlspecialchars($apt['patient_name']) ?></td>
                            <td><?= date('l, M j, Y g:i A', strtotime($apt['appointment_time'])) ?></td>
                            <td><span class="status <?= htmlspecialchars($apt['status']) ?>"><?= htmlspecialchars($apt['status']) ?></span></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </section>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
