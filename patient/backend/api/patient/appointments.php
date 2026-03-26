<?php
/**
 * Horus - Patient appointments list — patient module backend
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../../../../ux ui/includes/init.php';

requireAuth();
requireRole('patient');

$patientId = (int) $_SESSION['user_id'];

$stmt = $pdo->prepare("
    SELECT a.id, a.doctor_id, a.appointment_time, a.appointment_type, a.status, a.consultation_fee, a.service_fee,
           u.full_name AS doctor_name, dp.specialty, c.name AS clinic_name, c.city
    FROM appointments a
    JOIN users u ON a.doctor_id = u.id
    LEFT JOIN doctors_profile dp ON u.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE a.patient_id = ?
    ORDER BY a.appointment_time DESC
");
$stmt->execute([$patientId]);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

$now = new DateTimeImmutable('now', new DateTimeZone(date_default_timezone_get()));
$upcoming = [];
$past = [];

foreach ($rows as $row) {
    $row['id'] = (int) $row['id'];
    $row['consultation_fee'] = (float) $row['consultation_fee'];
    $row['service_fee'] = (float) $row['service_fee'];
    $at = new DateTimeImmutable($row['appointment_time'], $now->getTimezone());
    $row['appointment_time_iso'] = $at->format(DateTimeInterface::ATOM);
    $doctorId = (int) $row['doctor_id'];
    $ref = 'H-' . str_pad((string) $row['id'], 5, '0', STR_PAD_LEFT);
    $item = [
        'id'                   => $row['id'],
        'doctor_id'            => $doctorId,
        'reference'            => $ref,
        'appointment_time'     => $row['appointment_time'],
        'appointment_time_iso' => $row['appointment_time_iso'],
        'appointment_type'     => $row['appointment_type'],
        'status'               => $row['status'],
        'consultation_fee'     => $row['consultation_fee'],
        'service_fee'          => $row['service_fee'],
        'doctor_name'          => $row['doctor_name'],
        'specialty'            => $row['specialty'],
        'clinic_name'          => $row['clinic_name'],
        'city'                 => $row['city'],
    ];
    // Upcoming: future time and still active (not cancelled / completed / no-show)
    $isPastTime = $at < $now;
    $isTerminal = in_array($row['status'], ['cancelled', 'completed', 'no_show'], true);
    if (!$isPastTime && !$isTerminal) {
        $upcoming[] = $item;
    } else {
        $past[] = $item;
    }
}

// Show soonest upcoming appointments first
usort($upcoming, static function (array $a, array $b): int {
    return strcmp((string) $a['appointment_time'], (string) $b['appointment_time']);
});

echo json_encode([
    'upcoming' => $upcoming,
    'past'     => $past,
]);
