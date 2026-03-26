-- =====================================================
-- Horus - Sample Data for Testing
-- Run AFTER schema.sql
-- =====================================================

USE horus_medical;

-- Sample patient (password: Patient123!)
INSERT INTO users (full_name, email, password_hash, role) VALUES
('John Patient', 'patient@horus.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'patient')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- Sample doctor (password: password)
INSERT INTO users (full_name, email, password_hash, role) VALUES
('Dr. James Wilson', 'doctor@horus.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- Get clinic id (assumes City Heart Institute exists from schema)
SET @clinic_id = (SELECT id FROM clinics LIMIT 1);
SET @doctor_id = (SELECT id FROM users WHERE email = 'doctor@horus.com' AND role = 'doctor' LIMIT 1);

-- Doctor profile
INSERT INTO doctors_profile (doctor_id, clinic_id, specialty, bio, consultation_fee, experience_years, rating, total_reviews)
VALUES (@doctor_id, @clinic_id, 'Cardiology', 'Senior Cardiologist with 15+ years experience.', 150.00, 15, 4.9, 124)
ON DUPLICATE KEY UPDATE specialty = VALUES(specialty);

-- Available slots for next 7 days (9am-5pm, 30-min slots)
-- Only inserts if doctor exists
INSERT INTO available_slots (doctor_id, slot_date, slot_time, duration_minutes, status)
SELECT @doctor_id, DATE_ADD(CURDATE(), INTERVAL d DAY), t.slot_time, 30, 'available'
FROM (SELECT 0 AS d UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6) days
CROSS JOIN (
  SELECT '09:00:00' AS slot_time UNION SELECT '09:30:00' UNION SELECT '10:00:00' UNION SELECT '10:30:00'
  UNION SELECT '11:00:00' UNION SELECT '11:30:00' UNION SELECT '13:00:00' UNION SELECT '13:30:00'
  UNION SELECT '14:00:00' UNION SELECT '14:30:00' UNION SELECT '15:00:00' UNION SELECT '15:30:00'
  UNION SELECT '16:00:00' UNION SELECT '16:30:00' UNION SELECT '17:00:00'
) t
WHERE @doctor_id IS NOT NULL
ON DUPLICATE KEY UPDATE status = 'available';
