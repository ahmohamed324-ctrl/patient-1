<?php
/**
 * Horus - Admin Dashboard
 *
 * Admins can see all tables and manage users.
 * RBAC: Only users with 'admin' role can access.
 */

declare(strict_types=1);

require __DIR__ . '/../includes/init.php';
requireRole('admin');

$pageTitle = 'Admin Dashboard - Horus';

// Counts for overview
$counts = [
    'users'       => $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'doctors'     => $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'doctor'")->fetchColumn(),
    'patients'    => $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'patient'")->fetchColumn(),
    'clinics'     => $pdo->query('SELECT COUNT(*) FROM clinics')->fetchColumn(),
    'appointments'=> $pdo->query('SELECT COUNT(*) FROM appointments')->fetchColumn(),
];

// Recent users
$stmt = $pdo->query('SELECT id, full_name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 10');
$recentUsers = $stmt->fetchAll();

// Recent appointments
$stmt = $pdo->query("
    SELECT a.id, a.appointment_time, a.status,
           pa.full_name AS patient_name, doc.full_name AS doctor_name
    FROM appointments a
    JOIN users pa ON a.patient_id = pa.id
    JOIN users doc ON a.doctor_id = doc.id
    ORDER BY a.created_at DESC
    LIMIT 10
");
$recentAppointments = $stmt->fetchAll();

require __DIR__ . '/../includes/header.php';
?>
<div class="dashboard admin-dashboard">
    <h1>Admin Dashboard</h1>
    <p>Manage the Horus Medical Reservation platform.</p>

    <section class="stats-grid">
        <div class="stat-card">
            <span class="stat-value"><?= (int)$counts['users'] ?></span>
            <span class="stat-label">Total Users</span>
        </div>
        <div class="stat-card">
            <span class="stat-value"><?= (int)$counts['doctors'] ?></span>
            <span class="stat-label">Doctors</span>
        </div>
        <div class="stat-card">
            <span class="stat-value"><?= (int)$counts['patients'] ?></span>
            <span class="stat-label">Patients</span>
        </div>
        <div class="stat-card">
            <span class="stat-value"><?= (int)$counts['clinics'] ?></span>
            <span class="stat-label">Clinics</span>
        </div>
        <div class="stat-card">
            <span class="stat-value"><?= (int)$counts['appointments'] ?></span>
            <span class="stat-label">Appointments</span>
        </div>
    </section>

    <section class="admin-section">
        <h2>Recent Users</h2>
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($recentUsers as $u): ?>
                    <tr>
                        <td>#<?= (int)$u['id'] ?></td>
                        <td><?= htmlspecialchars($u['full_name']) ?></td>
                        <td><?= htmlspecialchars($u['email']) ?></td>
                        <td><span class="role-badge <?= htmlspecialchars($u['role']) ?>"><?= htmlspecialchars($u['role']) ?></span></td>
                        <td><?= date('M j, Y', strtotime($u['created_at'])) ?></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </section>

    <section class="admin-section">
        <h2>Recent Appointments</h2>
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Ref</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date/Time</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($recentAppointments as $a): ?>
                    <tr>
                        <td>HOR-<?= $a['id'] ?></td>
                        <td><?= htmlspecialchars($a['patient_name']) ?></td>
                        <td><?= htmlspecialchars($a['doctor_name']) ?></td>
                        <td><?= date('M j, Y g:i A', strtotime($a['appointment_time'])) ?></td>
                        <td><span class="status <?= htmlspecialchars($a['status']) ?>"><?= htmlspecialchars($a['status']) ?></span></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </section>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
