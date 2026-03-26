<?php
/**
 * Horus - Book Appointment API
 *
 * Handles the "Confirm Booking" action.
 * 1. Validates slot availability
 * 2. Inserts into appointments table
 * 3. Updates available_slots status to 'booked'
 *
 * Uses PDO transactions for atomicity.
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../includes/init.php';

requireAuth();
requireRole('patient');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: $_POST;

$slotId = isset($input['slot_id']) ? (int) $input['slot_id'] : 0;
$doctorId = isset($input['doctor_id']) ? (int) $input['doctor_id'] : 0;
$appointmentType = trim($input['appointment_type'] ?? 'General Consultation');

if (!$slotId || !$doctorId) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing slot_id or doctor_id']);
    exit;
}

$patientId = (int) $_SESSION['user_id'];

$config = require __DIR__ . '/../config/app.php';
$serviceFee = (float) ($config['service_fee'] ?? 5.00);

try {
    $pdo->beginTransaction();

    // Fetch slot and validate
    $stmt = $pdo->prepare('SELECT * FROM available_slots WHERE id = ? AND doctor_id = ? AND status = ?');
    $stmt->execute([$slotId, $doctorId, 'available']);
    $slot = $stmt->fetch();

    if (!$slot) {
        $pdo->rollBack();
        http_response_code(409);
        echo json_encode(['success' => false, 'error' => 'This slot is no longer available.']);
        exit;
    }

    // Get doctor's consultation fee
    $stmt = $pdo->prepare('SELECT consultation_fee FROM doctors_profile WHERE doctor_id = ?');
    $stmt->execute([$doctorId]);
    $profile = $stmt->fetch();
    $consultationFee = $profile ? (float) $profile['consultation_fee'] : 0;

    // Build appointment datetime
    $appointmentTime = $slot['slot_date'] . ' ' . $slot['slot_time'];

    // Insert appointment
    $stmt = $pdo->prepare("
        INSERT INTO appointments (patient_id, doctor_id, slot_id, appointment_time, appointment_type, consultation_fee, service_fee, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'scheduled')
    ");
    $stmt->execute([$patientId, $doctorId, $slotId, $appointmentTime, $appointmentType, $consultationFee, $serviceFee]);
    $appointmentId = (int) $pdo->lastInsertId();

    // Update slot status
    $stmt = $pdo->prepare('UPDATE available_slots SET status = ?, appointment_id = ? WHERE id = ?');
    $stmt->execute(['booked', $appointmentId, $slotId]);

    $pdo->commit();

    echo json_encode([
        'success'         => true,
        'appointment_id'  => $appointmentId,
        'redirect'        => '/booking-success.php?id=' . $appointmentId,
    ]);
} catch (Exception $e) {
    $pdo->rollBack();
    error_log('Booking error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Booking failed. Please try again.']);
}
