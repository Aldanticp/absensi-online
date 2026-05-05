<?php
/**
 * absensi.php - Halaman Input Absensi
 */
session_start();

if (!isset($_SESSION['user'])) {
    header("Location: index.php");
    exit;
}

$user = $_SESSION['user'];
$message = "";

if (isset($_GET['status'])) {
    $status = $_GET['status'];
    $allowed = ['Hadir', 'Izin', 'Sakit'];

    if (in_array($status, $allowed)) {
        // Simulasi simpan data ke array session
        $_SESSION['absensi_data'][] = [
            'id' => uniqid(),
            'username' => $user['username'],
            'date' => date('d/m/Y'),
            'time' => date('H:i:s'),
            'status' => $status
        ];
        $message = "Berhasil mencatat kehadiran sebagai: $status";
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Input Absensi - Sistem Absensi</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-container">
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>ABSENSI <span>PRO</span></h2>
            </div>
            <nav class="sidebar-nav">
                <a href="dashboard.php">🏠 Dashboard</a>
                <a href="absensi.php" class="active">📝 Absensi</a>
                <a href="riwayat.php">⏳ Riwayat</a>
                <?php if ($user['role'] == 'admin'): ?>
                    <a href="admin.php">⚙️ Admin Panel</a>
                <?php endif; ?>
                <div class="nav-divider"></div>
                <a href="logout.php" class="logout-link">🚪 Logout</a>
            </nav>
        </aside>

        <main class="main-content">
            <header class="top-header">
                <div class="user-info">
                   <span class="user-name">📍 Konfirmasi Kehadiran</span>
                </div>
                <div class="header-date">
                    ⏰ <?php echo date('H:i'); ?> WIB
                </div>
            </header>

            <div class="content">
                <div class="page-title">
                    <h1>Absensi Mandiri</h1>
                    <p>Klik tombol di bawah untuk menentukan status kehadiran Anda hari ini.</p>
                </div>

                <?php if ($message): ?>
                    <div class="alert alert-success">
                        ✅ <?php echo $message; ?>
                    </div>
                <?php endif; ?>

                <div class="absensi-actions">
                    <a href="absensi.php?status=Hadir" class="absensi-btn hadir">
                        <div class="btn-icon">✔️</div>
                        <div class="btn-text">
                            <h3>HADIR</h3>
                            <p>Tepat Waktu</p>
                        </div>
                    </a>
                    <a href="absensi.php?status=Izin" class="absensi-btn izin">
                        <div class="btn-icon">📄</div>
                        <div class="btn-text">
                            <h3>IZIN</h3>
                            <p>Keperluan Mendesak</p>
                        </div>
                    </a>
                    <a href="absensi.php?status=Sakit" class="absensi-btn sakit">
                        <div class="btn-icon">🏥</div>
                        <div class="btn-text">
                            <h3>SAKIT</h3>
                            <p>Butuh Istirahat</p>
                        </div>
                    </a>
                </div>

                <div class="disclaimer">
                    <p><strong>Catatan:</strong> Data hanya disimpan dalam memori session PHP server selama Anda tidak melakukan logout atau menutup browser sepenuhnya (jika session lifetime diatur pendek).</p>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
