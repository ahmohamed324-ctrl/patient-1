<?php
/**
 * Horus - Cancel appointment — patient module backend
 */

declare(strict_types=1);

header('Content-Type: application/json');

require __DIR__ . '/../../../../ux ui/includes/init.php';

requireAuth();
requireRole('patient');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input') ?: '{}', true) ?: [];
$appointmentId = isset($input['appointment_id']) ? (int) $input['appointment_id'] : 0;
if (!$appointmentId) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing appointment_id']);
    exit;
}

$patientId = (int) $_SESSION['user_id'];

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare('SELECT id, patient_id, slot_id, status FROM appointments WHERE id = ?');
    $stmt->execute([$appointmentId]);
    $appt = $stmt->fetch();

    if (!$appt || (int) $appt['patient_id'] !== $patientId) {
        $pdo->rollBack();
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'Appointment not found.']);
        exit;
    }

    if ($appt['status'] !== 'scheduled') {
        $pdo->rollBack();
        http_response_code(409);
        echo json_encode(['success' => false, 'error' => 'Only scheduled appointments can be cancelled.']);
        exit;
    }

    $stmt = $pdo->prepare("UPDATE appointments SET status = 'cancelled' WHERE id = ?");
    $stmt->execute([$appointmentId]);

    if (!empty($appt['slot_id'])) {
        $sid = (int) $appt['slot_id'];
        $stmt = $pdo->prepare("UPDATE available_slots SET status = 'available', appointment_id = NULL WHERE id = ?");
        $stmt->execute([$sid]);
    }

    $pdo->commit();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    $pdo->rollBack();
    error_log('Cancel appointment: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Could not cancel appointment.']);
}
