<?php
/**
 * Horus Medical Reservation Platform - Database Configuration
 *
 * Provides PDO connection for all database interactions.
 * Uses prepared statements - NEVER concatenate user input into SQL.
 */

declare(strict_types=1);

$dbConfig = [
    'host'     => $_ENV['DB_HOST'] ?? 'localhost',
    'dbname'   => $_ENV['DB_NAME'] ?? 'horus_medical',
    'charset'  => 'utf8mb4',
    'username' => $_ENV['DB_USER'] ?? 'root',
    'password' => $_ENV['DB_PASS'] ?? '',
];

$dsn = "mysql:host={$dbConfig['host']};dbname={$dbConfig['dbname']};charset={$dbConfig['charset']}";

$pdoOptions = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $dbConfig['username'], $dbConfig['password'], $pdoOptions);
} catch (PDOException $e) {
    $appConfig = require __DIR__ . '/app.php';
    if (($appConfig['env'] ?? 'development') === 'development') {
        throw new PDOException('Database connection failed: ' . $e->getMessage());
    }
    error_log('Database connection failed: ' . $e->getMessage());
    die('Service temporarily unavailable. Please try again later.');
}
