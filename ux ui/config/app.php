<?php
/**
 * Horus Medical Reservation Platform - Application Configuration
 */

declare(strict_types=1);

return [
    'name'       => 'Horus Medical Reservation System',
    'url'        => 'http://localhost',
    'env'        => 'development', // development | production
    'debug'      => true,
    'timezone'   => 'Africa/Cairo',
    'service_fee'=> 5.00,  // Fixed service fee per appointment (e.g., $5)
    /** React patient SPA URL — when set, PHP patient dashboard redirects here */
    'patient_app_url' => getenv('PATIENT_APP_URL') ?: null,
    /** Allowed browser origins for /api/* (Vite dev server, production front URL) */
    'cors_origins' => array_values(array_unique(array_filter([
        getenv('CORS_ALLOWED') ?: null,
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost',
        'http://127.0.0.1',
    ]))),
];
