<?php
/**
 * admin.php - Halaman Panel Admin (Tampilan User)
 */
session_start();

if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
    header("Location: dashboard.php");
    exit;
}

// Dummy data user
$dummy_users = [
    ['id' => 1, 'name' => 'Administrator', 'user' => 'admin', 'role' => 'ADMIN', 'status' => 'Aktif'],
    ['id' => 2, 'name' => 'Dr. Budi Santoso', 'user' => 'dosen', 'role' => 'DOSEN', 'status' => 'Aktif'],
    ['id' => 3, 'name' => 'Mahasiswa Contoh', 'user' => 'mahasiswa', 'role' => 'MAHASISWA', 'status' => 'Aktif'],
    ['id' => 4, 'name' => 'Siska JKT48', 'user' => 'siska', 'role' => 'MAHASISWA', 'status' => 'Non-Aktif'],
];
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel - Sistem Absensi</title>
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
                <a href="riwayat.php">⏳ Riwayat</a>
                <a href="admin.php" class="active">⚙️ Admin Panel</a>
                <div class="nav-divider"></div>
                <a href="logout.php" class="logout-link">🚪 Logout</a>
            </nav>
        </aside>

        <main class="main-content">
            <header class="top-header">
                <div class="user-info">
                   <span class="user-name">🔐 Kontrol Manajemen User</span>
                </div>
                <div class="header-date">
                    <button class="btn btn-sm btn-primary">+ Tambah User</button>
                </div>
            </header>

            <div class="content">
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Nama Lengkap</th>
                                <th>Username</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($dummy_users as $u): ?>
                                <tr>
                                    <td><strong><?php echo $u['name']; ?></strong></td>
                                    <td>@<?php echo $u['user']; ?></td>
                                    <td><span class="label"><?php echo $u['role']; ?></span></td>
                                    <td>
                                        <span class="status-dot <?php echo $u['status'] == 'Aktif' ? 'on' : 'off'; ?>"></span>
                                        <?php echo $u['status']; ?>
                                    </td>
                                    <td>
                                        <button class="btn-icon-subtle">✏️</button>
                                        <button class="btn-icon-subtle danger">🗑️</button>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
