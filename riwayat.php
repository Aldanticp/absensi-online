<?php
/**
 * riwayat.php - Halaman Tabel Riwayat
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

// Urutkan dari yang terbaru (menggunakan array_reverse karena penambahan baru di push ke akhir)
$my_absensi = array_reverse($my_absensi);
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Riwayat Absensi - Sistem Absensi</title>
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
                <a href="absensi.php">📝 Absensi</a>
                <a href="riwayat.php" class="active">⏳ Riwayat</a>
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
                   <span class="user-name">📋 Rekapitulasi Kehadiran</span>
                </div>
                <div class="header-date">
                    Total: <?php echo count($my_absensi); ?> Records
                </div>
            </header>

            <div class="content">
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Tanggal</th>
                                <th>Waktu</th>
                                <th>Status</th>
                                <th>Keterangan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (empty($my_absensi)): ?>
                                <tr>
                                    <td colspan="5" class="text-center">Belum ada data absensi tercatat.</td>
                                </tr>
                            <?php else: $no = 1; foreach ($my_absensi as $row): ?>
                                <tr>
                                    <td><?php echo $no++; ?></td>
                                    <td><?php echo $row['date']; ?></td>
                                    <td class="font-mono"><?php echo $row['time']; ?></td>
                                    <td>
                                        <span class="badge <?php echo strtolower($row['status']); ?>">
                                            <?php echo $row['status']; ?>
                                        </span>
                                    </td>
                                    <td>Otomatis Server</td>
                                </tr>
                            <?php endforeach; endif; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
