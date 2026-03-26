<?php
/**
 * Horus - Login
 *
 * Handles Patient, Doctor, and Admin/Clinic login.
 * Uses password_verify() for secure authentication.
 */

declare(strict_types=1);

require __DIR__ . '/../includes/init.php';

redirectIfLoggedIn();

$error = '';
$loginType = $_POST['login_type'] ?? $_GET['t'] ?? 'patient';
if (!in_array($loginType, ['patient', 'doctor', 'clinic'], true)) {
    $loginType = 'patient';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (empty($email) || empty($password)) {
        $error = 'Please enter both email and password.';
    } else {
        // Fetch user by email (prepared statement - prevents SQL injection)
        $stmt = $pdo->prepare('SELECT id, full_name, email, password_hash, role FROM users WHERE email = ?');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password_hash'])) {
            // Validate role matches selected login type
            $expectedRole = match ($loginType) {
                'patient' => 'patient',
                'doctor'  => 'doctor',
                'clinic'  => 'admin', // Clinic login maps to admin role
                default   => 'patient',
            };

            if ($user['role'] !== $expectedRole) {
                $error = "Please use the correct login tab for your account type.";
            } else {
                // Regenerate session ID to prevent fixation
                session_regenerate_id(true);

                $_SESSION['user_id'] = (int) $user['id'];
                $_SESSION['full_name'] = $user['full_name'];
                $_SESSION['email'] = $user['email'];
                $_SESSION['role'] = $user['role'];

                $appCfg = require __DIR__ . '/../config/app.php';
                if ($user['role'] === 'patient' && !empty($appCfg['patient_app_url'])) {
                    header('Location: ' . $appCfg['patient_app_url']);
                    exit;
                }

                header('Location: ' . getDashboardPath($user['role']));
                exit;
            }
        } else {
            $error = 'Invalid email or password.';
        }
    }
}

$pageTitle = 'Login - Horus';
require __DIR__ . '/../includes/header.php';
?>
<div class="login-page">
    <div class="login-panel promo">
        <h1>Your health, our absolute priority.</h1>
        <p>Access the Horus medical portal to manage appointments, view records, and connect with healthcare professionals.</p>
        <div class="promo-logo">HORUS MEDICAL RESERVATION SYSTEM</div>
        <p class="promo-stat">Joined by 10,000+ medical staff</p>
    </div>
    <div class="login-panel form-panel">
        <h2>Welcome Back</h2>
        <p class="subtitle">Please sign in to your account</p>

        <div class="login-tabs">
            <a href="?t=patient" class="tab <?= $loginType === 'patient' ? 'active' : '' ?>">Patient Login</a>
            <a href="?t=doctor" class="tab <?= $loginType === 'doctor' ? 'active' : '' ?>">Doctor Login</a>
            <a href="?t=clinic" class="tab <?= $loginType === 'clinic' ? 'active' : '' ?>">Clinic Login</a>
        </div>

        <?php if ($error): ?>
            <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
        <?php endif; ?>

        <form method="POST" class="login-form">
            <input type="hidden" name="login_type" value="<?= htmlspecialchars($loginType) ?>">
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="e.g. name@hospital.com" value="<?= htmlspecialchars($_POST['email'] ?? '') ?>" required>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
            </div>
            <p><a href="/auth/forgot-password.php">Forgot Password?</a></p>
            <div class="form-group checkbox">
                <label><input type="checkbox" name="remember" value="1"> Keep Me Signed In</label>
            </div>
            <button type="submit" class="btn btn-primary">Sign In to Horus</button>
        </form>
        <p class="register-link">Don't have an account yet? <a href="/auth/register.php">Register here</a></p>
    </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
