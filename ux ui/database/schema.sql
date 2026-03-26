-- =====================================================
-- Horus Medical Reservation Platform - Database Schema
-- =====================================================
-- Run this script to create all required tables for the platform.
-- Requires MySQL 5.7+ or MariaDB 10.2+

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS `horus_medical` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `horus_medical`;

-- -----------------------------------------------------
-- Table: users
-- Central hub for all users (patients, doctors, admins)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('patient', 'doctor', 'admin') NOT NULL DEFAULT 'patient',
    `phone` VARCHAR(20) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_email` (`email`),
    INDEX `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table: clinics
-- Medical facilities/hospitals where doctors practice
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `clinics` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `address` VARCHAR(500) NOT NULL,
    `city` VARCHAR(100) NOT NULL,
    `zip_code` VARCHAR(20) NULL,
    `phone` VARCHAR(20) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_city` (`city`),
    INDEX `idx_zip` (`zip_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table: doctors_profile
-- Extended profile for users with doctor role
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `doctors_profile` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `doctor_id` INT UNSIGNED NOT NULL UNIQUE,
    `clinic_id` INT UNSIGNED NULL,
    `specialty` VARCHAR(255) NOT NULL,
    `bio` TEXT NULL,
    `consultation_fee` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `experience_years` INT UNSIGNED NULL DEFAULT 0,
    `rating` DECIMAL(3, 2) DEFAULT 0.00,
    `total_reviews` INT UNSIGNED DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_doctor_user` FOREIGN KEY (`doctor_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_doctor_clinic` FOREIGN KEY (`clinic_id`) REFERENCES `clinics`(`id`) ON DELETE SET NULL,
    INDEX `idx_specialty` (`specialty`),
    INDEX `idx_clinic` (`clinic_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table: available_slots
-- Time slots that doctors make available for booking
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `available_slots` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `doctor_id` INT UNSIGNED NOT NULL,
    `slot_date` DATE NOT NULL,
    `slot_time` TIME NOT NULL,
    `duration_minutes` INT UNSIGNED DEFAULT 30,
    `status` ENUM('available', 'booked', 'cancelled') NOT NULL DEFAULT 'available',
    `appointment_id` INT UNSIGNED NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_slot_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    UNIQUE KEY `unique_doctor_datetime` (`doctor_id`, `slot_date`, `slot_time`),
    INDEX `idx_doctor_date` (`doctor_id`, `slot_date`),
    INDEX `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table: appointments
-- Bridge table connecting patients to doctors
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `appointments` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `patient_id` INT UNSIGNED NOT NULL,
    `doctor_id` INT UNSIGNED NOT NULL,
    `slot_id` INT UNSIGNED NULL,
    `appointment_time` DATETIME NOT NULL,
    `appointment_type` VARCHAR(100) NULL DEFAULT 'General Consultation',
    `consultation_fee` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `service_fee` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `status` ENUM('scheduled', 'completed', 'cancelled', 'no_show') NOT NULL DEFAULT 'scheduled',
    `notes` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT `fk_appt_patient` FOREIGN KEY (`patient_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_appt_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_appt_slot` FOREIGN KEY (`slot_id`) REFERENCES `available_slots`(`id`) ON DELETE SET NULL,
    INDEX `idx_patient` (`patient_id`),
    INDEX `idx_doctor` (`doctor_id`),
    INDEX `idx_status` (`status`),
    INDEX `idx_appointment_time` (`appointment_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add foreign key to available_slots for appointment_id (circular reference - add after appointments exists)
ALTER TABLE `available_slots` 
    ADD CONSTRAINT `fk_slot_appointment` FOREIGN KEY (`appointment_id`) REFERENCES `appointments`(`id`) ON DELETE SET NULL;

-- -----------------------------------------------------
-- Seed: Default admin user (password: "password" - CHANGE IMMEDIATELY!)
-- Change this password after first login!
-- -----------------------------------------------------
INSERT INTO `users` (`full_name`, `email`, `password_hash`, `role`) VALUES 
('System Admin', 'admin@horus.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- -----------------------------------------------------
-- Seed: Sample clinic
-- -----------------------------------------------------
INSERT INTO `clinics` (`name`, `description`, `address`, `city`, `zip_code`, `phone`) VALUES 
('City Heart Institute', 'State-of-the-art facility specializing in comprehensive family care and cardiovascular services.', '123 Medical Center Dr', 'Cairo', '11511', '+20 2 1234 5678')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

SET FOREIGN_KEY_CHECKS = 1;
