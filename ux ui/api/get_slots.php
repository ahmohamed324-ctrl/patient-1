<?php
/**
 * Horus - Get Available Slots API
 *
 * Returns available time slots for a doctor on a given date.
 * Used by the booking page to populate slot selection.
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../includes/init.php';

requireAuth();

$doctorId = isset($_GET['doctor_id']) ? (int) $_GET['doctor_id'] : 0;
$date = $_GET['date'] ?? '';

if (!$doctorId || !$date) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing doctor_id or date']);
    exit;
}

// Validate date format (Y-m-d)
$dateObj = DateTime::createFromFormat('Y-m-d', $date);
if (!$dateObj || $dateObj->format('Y-m-d') !== $date) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid date format. Use Y-m-d']);
    exit;
}

// Don't allow past dates
if ($date < date('Y-m-d')) {
    echo json_encode(['slots' => []]);
    exit;
}

// Fetch available slots for this doctor on this date
$stmt = $pdo->prepare("
    SELECT id, slot_time, duration_minutes
    FROM available_slots
    WHERE doctor_id = ? AND slot_date = ? AND status = 'available'
    ORDER BY slot_time ASC
");
$stmt->execute([$doctorId, $date]);
$slots = $stmt->fetchAll();

// Format for frontend
$formatted = array_map(function ($s) {
    return [
        'id'       => (int) $s['id'],
        'time'     => date('g:i A', strtotime($s['slot_time'])),
        'time_24'  => $s['slot_time'],
        'duration' => (int) $s['duration_minutes'],
    ];
}, $slots);

echo json_encode(['slots' => $formatted]);
