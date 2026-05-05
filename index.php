<?php
/**
 * index.php - Halaman Login
 * Menggunakan PHP Session untuk simulasi autentikasi
 */
session_start();

// Redirect jika sudah login
if (isset($_SESSION['user'])) {
    header("Location: dashboard.php");
    exit;
}

$error = "";

// Simulasi Hardcode User
$users = [
    'admin' => ['password' => 'admin123', 'role' => 'admin'],
    'dosen' => ['password' => 'dosen123', 'role' => 'dosen'],
    'mahasiswa' => ['password' => 'mhs123', 'role' => 'mahasiswa']
];

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $password = $_POST['password'];

    if (isset($users[$username]) && $users[$username]['password'] == $password) {
        // Simpan data ke session
        $_SESSION['user'] = [
            'username' => $username,
            'role' => $users[$username]['role']
        ];
        
        // Inisialisasi array absensi jika belum ada
        if (!isset($_SESSION['absensi_data'])) {
            $_SESSION['absensi_data'] = [];
        }

        header("Location: dashboard.php");
        exit;
    } else {
        $error = "Username atau Password salah!";
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Sistem Absensi Online</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="login-page">
    <div class="login-container">
        <div class="login-header">
            <div class="icon-box">🛡️</div>
            <h1>Sistem Absensi</h1>
            <p>Silakan masuk ke akun Anda</p>
        </div>

        <?php if ($error): ?>
            <div class="alert alert-danger"><?php echo $error; ?></div>
        <?php endif; ?>

        <form action="" method="POST">
            <div class="form-group">
                <label>Username</label>
                <input type="text" name="username" placeholder="Masukkan username" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" placeholder="••••••••" required>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Masuk Sekarang</button>
        </form>

        <div class="demo-info">
            <p>Demo Akun:</p>
            <span>admin/admin123</span> | <span>dosen/dosen123</span> | <span>mahasiswa/mhs123</span>
        </div>
    </div>
</body>
</html>
