# Horus Medical Reservation Platform - Backend

PHP backend for the Horus medical reservation system. Built with PDO, prepared statements, and role-based access control.

## Requirements

- PHP 8.0+
- MySQL 5.7+ or MariaDB 10.2+
- Apache with mod_rewrite (or equivalent)

## Setup

### 1. Database

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_sample_data.sql
```

Or import via phpMyAdmin:
1. Create database `horus_medical` (or run schema.sql which creates it)
2. Run `database/schema.sql`
3. Run `database/seed_sample_data.sql` for sample doctors and slots

### 2. Configuration

Edit `config/database.php` or set environment variables:
- `DB_HOST` (default: localhost)
- `DB_NAME` (default: horus_medical)
- `DB_USER` (default: root)
- `DB_PASS` (default: empty)

### 3. Web Server

Point document root to the project folder. Ensure `index.php` is the directory index.

**Default credentials (change in production):**
- Admin: `admin@horus.com` / `password`
- Patient: `patient@horus.com` / `password`
- Doctor: `doctor@horus.com` / `password`

## Folder Structure

```
/config/database.php    - PDO connection
/config/app.php        - App settings (service fee, etc.)
/includes/init.php     - Bootstrap, session, $pdo
/includes/auth.php     - RBAC helpers
/includes/header.php   - Shared header
/includes/footer.php   - Shared footer
/auth/login.php        - Login (Patient/Doctor/Clinic tabs)
/auth/register.php     - Patient registration
/auth/logout.php       - Logout
/dashboard/patient.php - Patient dashboard
/dashboard/doctor.php  - Doctor appointments
/dashboard/admin.php   - Admin overview
/api/get_slots.php     - GET available slots for doctor+date
/api/book_appointment.php - POST to create booking
/book.php              - Booking page (date, time, confirm)
/booking-success.php   - Confirmation page
/doctors.php           - Doctor search/listing
/clinics.php           - Clinic listing
```

## Security

- All DB queries use PDO prepared statements
- Passwords hashed with `password_hash()` / `password_verify()`
- Session regeneration on login
- RBAC: Patient, Doctor, Admin roles

## API Endpoints

### GET /api/get_slots.php
- Params: `doctor_id`, `date` (Y-m-d)
- Returns: `{ slots: [{ id, time, time_24, duration }] }`

### POST /api/book_appointment.php
- JSON body: `{ slot_id, doctor_id, appointment_type? }`
- Returns: `{ success, appointment_id, redirect }`
