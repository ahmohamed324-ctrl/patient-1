<?php
/**
 * Horus - Booking Page
 *
 * Patient selects doctor, date, and time slot.
 * Displays booking summary and Confirm Booking button.
 */

declare(strict_types=1);

require __DIR__ . '/includes/init.php';
requireRole('patient');

$doctorId = isset($_GET['doctor_id']) ? (int) $_GET['doctor_id'] : 0;
if (!$doctorId) {
    header('Location: /doctors.php');
    exit;
}

// Fetch doctor and profile
$stmt = $pdo->prepare("
    SELECT u.id, u.full_name, dp.specialty, dp.bio, dp.consultation_fee, dp.experience_years, dp.rating, dp.total_reviews,
           c.name AS clinic_name, c.address, c.city
    FROM users u
    JOIN doctors_profile dp ON u.id = dp.doctor_id
    LEFT JOIN clinics c ON dp.clinic_id = c.id
    WHERE u.id = ? AND u.role = 'doctor'
");
$stmt->execute([$doctorId]);
$doctor = $stmt->fetch();

if (!$doctor) {
    header('Location: /doctors.php');
    exit;
}

$config = require __DIR__ . '/config/app.php';
$serviceFee = (float) ($config['service_fee'] ?? 5);
$consultationFee = (float) $doctor['consultation_fee'];
$totalFee = $consultationFee + $serviceFee;

$pageTitle = 'Book with ' . $doctor['full_name'] . ' - Horus';
require __DIR__ . '/includes/header.php';
?>
<div class="booking-page">
    <div class="booking-main">
        <div class="doctor-card booking-doc">
            <h2><?= htmlspecialchars($doctor['full_name']) ?></h2>
            <p class="dept"><?= htmlspecialchars($doctor['specialty']) ?></p>
            <p><?= htmlspecialchars($doctor['clinic_name'] ?? '') ?></p>
            <p><?= (int)($doctor['experience_years'] ?? 0) ?>+ Years Exp</p>
            <p class="rating">★ <?= number_format((float)$doctor['rating'], 1) ?> (<?= (int)($doctor['total_reviews'] ?? 0) ?> reviews)</p>
        </div>

        <section class="date-selection">
            <h3>Select Date</h3>
            <input type="date" id="slot-date" min="<?= date('Y-m-d') ?>" required>
        </section>

        <section class="slots-selection">
            <h3>Available Slots</h3>
            <div id="slots-container">
                <p class="placeholder">Select a date to see available times.</p>
            </div>
        </section>
    </div>

    <aside class="booking-summary">
        <h3>Booking Summary</h3>
        <div id="summary-details">
            <p><strong>DATE:</strong> <span id="summary-date">-</span></p>
            <p><strong>TIME:</strong> <span id="summary-time">-</span></p>
            <p><strong>Type:</strong> General Heart Consultation</p>
        </div>
        <div class="fee-breakdown">
            <p>Consultation Fee: $<?= number_format($consultationFee, 2) ?></p>
            <p>Service Fee: $<?= number_format($serviceFee, 2) ?></p>
            <p><strong>Total: $<span id="total-fee"><?= number_format($totalFee, 2) ?></span></strong></p>
        </div>
        <button type="button" id="confirm-booking" class="btn btn-primary" disabled>Confirm Booking &rarr;</button>
        <p class="policy-note">By confirming, you agree to our Terms of Service and Cancellation Policy.</p>
    </aside>
</div>

<script>
(function() {
    const doctorId = <?= $doctorId ?>;
    const dateInput = document.getElementById('slot-date');
    const slotsContainer = document.getElementById('slots-container');
    const confirmBtn = document.getElementById('confirm-booking');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');

    let selectedSlotId = null;
    let selectedSlotTime = null;

    dateInput.addEventListener('change', function() {
        const date = this.value;
        if (!date) return;
        slotsContainer.innerHTML = '<p>Loading...</p>';
        selectedSlotId = null;
        selectedSlotTime = null;
        confirmBtn.disabled = true;

        fetch('/api/get_slots.php?doctor_id=' + doctorId + '&date=' + date, { credentials: 'include' })
            .then(r => {
                const ct = r.headers.get('Content-Type') || '';
                if (!r.ok) return r.text().then(t => { throw { status: r.status, body: t }; });
                if (ct.includes('application/json')) return r.json();
                return r.text().then(t => { throw { status: r.status, body: t }; });
            })
            .then(data => {
                if (data.slots && data.slots.length) {
                    slotsContainer.innerHTML = data.slots.map(s => 
                        '<button type="button" class="slot-btn" data-id="' + s.id + '" data-time="' + s.time + '">' + s.time + '</button>'
                    ).join('');
                    slotsContainer.querySelectorAll('.slot-btn').forEach(btn => {
                        btn.addEventListener('click', () => selectSlot(btn));
                    });
                } else {
                    slotsContainer.innerHTML = '<p>No slots available for this date.</p>';
                }
            })
            .catch(() => { slotsContainer.innerHTML = '<p>Error loading slots.</p>'; });
    });

    function selectSlot(btn) {
        slotsContainer.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSlotId = parseInt(btn.dataset.id, 10);
        selectedSlotTime = btn.dataset.time;
        summaryDate.textContent = formatDate(dateInput.value);
        summaryTime.textContent = selectedSlotTime + ' - ' + add30min(selectedSlotTime);
        confirmBtn.disabled = false;
    }

    function formatDate(ymd) {
        const d = new Date(ymd + 'T12:00:00');
        return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
    }
    function add30min(t) {
        const [h, m, ap] = t.match(/(\d+):(\d+)\s*(AM|PM)/i).slice(1);
        let min = parseInt(m, 10) + 30;
        let hr = parseInt(h, 10);
        if (min >= 60) { min -= 60; hr++; }
        if (hr === 12 && ap.toUpperCase() === 'PM') return '12:' + String(min).padStart(2,'0') + ' PM';
        if (hr > 12) hr -= 12;
        return hr + ':' + String(min).padStart(2,'0') + ' ' + ap;
    }

    confirmBtn.addEventListener('click', function() {
        if (!selectedSlotId) return;
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Booking...';

        fetch('/api/book_appointment.php', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                slot_id: selectedSlotId,
                doctor_id: doctorId,
                appointment_type: 'General Consultation'
            })
        })
        .then(r => {
            const ct = r.headers.get('Content-Type') || '';
            if (!r.ok) return r.text().then(t => { throw { status: r.status, body: t }; });
            if (ct.includes('application/json')) return r.json();
            return r.text().then(t => { throw { status: r.status, body: t }; });
        })
        .then(data => {
            if (data.success && data.redirect) {
                window.location.href = data.redirect;
            } else {
                alert(data.error || 'Booking failed.');
                confirmBtn.disabled = false;
                confirmBtn.textContent = 'Confirm Booking →';
            }
        })
        .catch(err => {
            console.error('Booking request error:', err);
            const msg = err && err.body ? (typeof err.body === 'string' ? err.body : JSON.stringify(err.body)) : 'Network error. Please try again.';
            alert(msg);
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Confirm Booking →';
        });
    });
})();
</script>
<?php require __DIR__ . '/includes/footer.php'; ?>
