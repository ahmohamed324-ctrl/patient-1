<?php
/**
 * Horus - Patient dashboard data — patient module backend
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../../../../ux ui/includes/init.php';

requireAuth();
requireRole('patient');

$stmt = $pdo->query('SELECT id, name, description, city, address FROM clinics ORDER BY id LIMIT 3');
$featuredClinics = $stmt->fetchAll(PDO::FETCH_ASSOC);

$stmt = $pdo->query("
    SELECT u.id, u.full_name, dp.specialty, dp.consultation_fee, dp.rating, dp.total_reviews,
           c.name AS clinic_name, c.city, c.id AS clinic_id
    FROM users u
    JOIN doctors_profile dp ON u.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE u.role = 'doctor'
    ORDER BY dp.rating DESC
    LIMIT 4
");
$featuredDoctors = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($featuredDoctors as &$d) {
    $d['id'] = (int) $d['id'];
    $d['consultation_fee'] = (float) $d['consultation_fee'];
    $d['rating'] = (float) $d['rating'];
    $d['total_reviews'] = (int) $d['total_reviews'];
    $d['clinic_id'] = isset($d['clinic_id']) ? (int) $d['clinic_id'] : null;
}
unset($d);

foreach ($featuredClinics as &$c) {
    $c['id'] = (int) $c['id'];
}
unset($c);

echo json_encode([
    'user' => [
        'full_name' => $_SESSION['full_name'] ?? 'Patient',
        'email'     => $_SESSION['email'] ?? '',
    ],
    'featured_clinics'  => $featuredClinics,
    'featured_doctors'  => $featuredDoctors,
]);
