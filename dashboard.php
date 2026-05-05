<?php
/**
 * dashboard.php - Halaman Utama
 */
session_start();

if (!isset($_SESSION['user'])) {
    header("Location: index.php");
    exit;
}

$user = $_SESSION['user'];
$absensi = isset($_SESSION['absensi_data']) ? $_SESSION['absensi_data'] : [];

// Filter data milik user ini saja
$my_absensi = array_filter($absensi, function($item) use ($user) {
    return $item['username'] == $user['username'];
});

$stats = [
    'hadir' => count(array_filter($my_absensi, fn($i) => $i['status'] == 'Hadir')),
    'izin'  => count(array_filter($my_absensi, fn($i) => $i['status'] == 'Izin')),
    'sakit' => count(array_filter($my_absensi, fn($i) => $i['status'] == 'Sakit'))
];
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Sistem Absensi</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app-container">
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>ABSENSI <span>PRO</span></h2>
            </div>
            <nav class="sidebar-nav">
                <a href="dashboard.php" class="active">🏠 Dashboard</a>
                <a href="absensi.php">📝 Absensi</a>
                <a href="riwayat.php">⏳ Riwayat</a>
                <?php if ($user['role'] == 'admin'): ?>
                    <a href="admin.php">⚙️ Admin Panel</a>
                <?php endif; ?>
                <div class="nav-divider"></div>
                <a href="logout.php" class="logout-link">🚪 Logout</a>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <header class="top-header">
                <div class="user-info">
                    <div class="avatar"><?php echo strtoupper(substr($user['username'], 0, 1)); ?></div>
                    <div class="user-text">
                        <span class="user-name"><?php echo ucfirst($user['username']); ?></span>
                        <span class="user-role"><?php echo strtoupper($user['role']); ?></span>
                    </div>
                </div>
                <div class="header-date">
                    📅 <?php echo date('d F Y'); ?>
                </div>
            </header>

            <div class="content">
                <div class="welcome-section">
                    <h1>Selamat Datang, <?php echo ucfirst($user['username']); ?>!</h1>
                    <p>Cek ringkasan kehadiran Anda di platform ini.</p>
                </div>

                <!-- Card Stats -->
                <div class="stats-grid">
                    <div class="stat-card blue">
                        <div class="stat-icon">✔️</div>
                        <div class="stat-data">
                            <h3><?php echo $stats['hadir']; ?></h3>
                            <p>Hadir</p>
                        </div>
                    </div>
                    <div class="stat-card amber">
                        <div class="stat-icon">📄</div>
                        <div class="stat-data">
                            <h3><?php echo $stats['izin']; ?></h3>
                            <p>Izin</p>
                        </div>
                    </div>
                    <div class="stat-card red">
                        <div class="stat-icon">🏥</div>
                        <div class="stat-data">
                            <h3><?php echo $stats['sakit']; ?></h3>
                            <p>Sakit</p>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <h3>📢 Pengumuman Terbaru</h3>
                    <ul>
                        <li>Pastikan melakukan absensi sebelum jam 09:00 WIB untuk status Tepat Waktu.</li>
                        <li>Sistem menggunakan simulasi Session PHP, data akan hilang jika browser ditutup/session direset.</li>
                    </ul>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
