/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  History, 
  ShieldCheck, 
  LogOut, 
  Menu,
  X,
  Bell,
  User as UserIcon,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { User, Role, Attendance, AuthSession } from './types';

// Hardcoded users for simulation
const USERS: Record<string, { role: Role; password: string }> = {
  admin: { role: 'admin', password: 'admin123' },
  dosen: { role: 'dosen', password: 'dosen123' },
  mahasiswa: { role: 'mahasiswa', password: 'mhs123' },
};

export default function App() {
  const [session, setSession] = useState<AuthSession>(() => {
    const saved = localStorage.getItem('absensi_session');
    return saved ? JSON.parse(saved) : { user: null, isAuthenticated: false };
  });

  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [attendanceData, setAttendanceData] = useState<Attendance[]>(() => {
    const saved = localStorage.getItem('absensi_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync session to localStorage
  useEffect(() => {
    localStorage.setItem('absensi_session', JSON.stringify(session));
  }, [session]);

  // Sync attendance to localStorage
  useEffect(() => {
    localStorage.setItem('absensi_data', JSON.stringify(attendanceData));
  }, [attendanceData]);

  const handleLogin = (username: string, pass: string) => {
    const user = USERS[username];
    if (user && user.password === pass) {
      setSession({
        user: { username, role: user.role },
        isAuthenticated: true
      });
      setCurrentPage('dashboard');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setSession({ user: null, isAuthenticated: false });
    setCurrentPage('login');
  };

  const addAttendance = (status: Attendance['status']) => {
    if (!session.user) return;
    
    const now = new Date();
    const newEntry: Attendance = {
      id: Math.random().toString(36).substring(2, 9),
      username: session.user.username,
      date: now.toLocaleDateString('id-ID'),
      time: now.toLocaleTimeString('id-ID'),
      status,
      timestamp: Date.now()
    };
    
    setAttendanceData([newEntry, ...attendanceData]);
    return newEntry;
  };

  if (!session.isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage user={session.user!} data={attendanceData} />;
      case 'absensi':
        return <AbsensiPage onAdd={addAttendance} currentData={attendanceData} user={session.user!} />;
      case 'riwayat':
        return <RiwayatPage data={attendanceData} user={session.user!} />;
      case 'admin':
        return <AdminPage />;
      default:
        return <DashboardPage user={session.user!} data={attendanceData} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white flex flex-col transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-blue-800">
            <h1 className="text-xl font-bold tracking-tight uppercase">Sistem Absensi</h1>
            <p className="text-xs text-blue-300">Online v1.0 (Simulation)</p>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <NavItem 
              active={currentPage === 'dashboard'} 
              icon={<LayoutDashboard size={20} />} 
              label="Dashboard" 
              onClick={() => { setCurrentPage('dashboard'); setSidebarOpen(false); }} 
            />
            <NavItem 
              active={currentPage === 'absensi'} 
              icon={<UserCheck size={20} />} 
              label="Absensi Mandiri" 
              onClick={() => { setCurrentPage('absensi'); setSidebarOpen(false); }} 
            />
            <NavItem 
              active={currentPage === 'riwayat'} 
              icon={<History size={20} />} 
              label="Riwayat Saya" 
              onClick={() => { setCurrentPage('riwayat'); setSidebarOpen(false); }} 
            />
            
            {session.user?.role === 'admin' && (
              <div className="pt-4 mt-4 border-t border-blue-800">
                <p className="text-[10px] uppercase tracking-widest text-blue-400 px-3 mb-2">Admin Panel</p>
                <NavItem 
                  active={currentPage === 'admin'} 
                  icon={<ShieldCheck size={20} />} 
                  label="Kelola User" 
                  onClick={() => { setCurrentPage('admin'); setSidebarOpen(false); }} 
                />
              </div>
            )}
          </nav>

          <div className="p-6">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-300 hover:text-red-100 transition-colors"
            >
              <LogOut size={16} />
              <span>Logout Session</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 lg:hidden hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-blue-50">
                {session.user?.username.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold text-slate-700">
                {session.user?.username} 
                <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded ml-2 capitalize">
                  {session.user?.role}
                </span>
              </span>
            </div>
          </div>
          
          <div className="hidden md:block text-sm text-slate-500">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} | <span className="font-mono text-blue-600 font-semibold">{new Date().toLocaleTimeString('id-ID')}</span>
          </div>
        </header>

        {/* Page Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="p-4 bg-white border-t border-slate-200 text-center text-[10px] text-slate-400">
          PHP Native Simulation - Session Based Data - © 2026 Attendance Portal System
        </footer>
      </main>
    </div>

  );
}

function NavItem({ active, icon, label, onClick }: { active: boolean; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex items-center w-full space-x-3 p-3 rounded-lg font-medium transition-all
        ${active 
          ? 'bg-blue-800 text-white shadow-inner' 
          : 'text-blue-300 hover:text-white hover:bg-blue-800/50'}
      `}
    >
      <span className={`w-2 h-2 rounded-full transition-all ${active ? 'bg-blue-400 scale-125' : 'border border-blue-400'}`}></span>
      <span className="text-sm">{label}</span>
    </button>
  );
}

function LoginPage({ onLogin }: { onLogin: (u: string, p: string) => boolean }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(username, password)) {
      setError('');
    } else {
      setError('Kredensial tidak valid. Silakan coba lagi.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 mt-[-4rem]">
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-blue-600 rounded-3xl text-white mb-6 shadow-xl shadow-blue-100">
            <ShieldCheck size={36} />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight uppercase mb-1">Sistem Absensi</h1>
          <p className="text-xs font-medium text-slate-400">Portal Kehadiran Mandiri v1.0</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kredensial Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-slate-300 text-sm font-medium"
              placeholder="Username"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kunci Keamanan</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-slate-300 text-sm font-medium"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-wider rounded-xl border border-red-100"
            >
              {error}
            </motion.div>
          )}

          <button 
            type="submit" 
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:shadow-blue-200 transition-all active:scale-[0.98] tracking-wide"
          >
            MASUK KE DASHBOARD
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-slate-50 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Informasi Akun Demo</p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] text-slate-500 font-black tracking-tight">mhs / mhs123</span>
            <span className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] text-slate-500 font-black tracking-tight">dosen / dosen123</span>
            <span className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] text-slate-500 font-black tracking-tight">admin / admin123</span>
          </div>
        </div>
      </div>
      <p className="mt-12 text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">University Portal System</p>
    </div>
  );
}

function DashboardPage({ user, data }: { user: User, data: Attendance[] }) {
  const userData = data.filter(d => d.username === user.username);
  
  const stats = {
    hadir: userData.filter(d => d.status === 'Hadir').length,
    izin: userData.filter(d => d.status === 'Izin').length,
    sakit: userData.filter(d => d.status === 'Sakit').length,
  };

  return (
    <div className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Total Hadir" 
          value={stats.hadir} 
          initial="H"
          color="blue" 
        />
        <StatCard 
          label="Izin" 
          value={stats.izin} 
          initial="I"
          color="amber" 
        />
        <StatCard 
          label="Sakit" 
          value={stats.sakit} 
          initial="S"
          color="red" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6">
        {/* MINI ABSENSI IN DASHBOARD */}
        <div className="md:col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-2">
             <h4 className="font-bold flex items-center text-slate-800">
                <span className="w-1 h-4 bg-blue-600 rounded mr-2"></span>
                Ringkasan Kehadiran
             </h4>
             <span className="text-xs text-slate-400 italic">Data otomatis diperbarui dari session</span>
           </div>
           <p className="text-sm text-slate-500">Selamat datang kembali, <span className="font-bold text-blue-600">{user.username}</span>. Silakan gunakan menu <span className="italic">Absensi Mandiri</span> untuk mencatat kehadiran harian Anda.</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, initial, color }: { label: string, value: number, initial: string, color: 'blue' | 'amber' | 'red' }) {
  const styles = {
    blue: { text: 'text-blue-600', bg: 'bg-blue-50' },
    amber: { text: 'text-amber-500', bg: 'bg-amber-50' },
    red: { text: 'text-red-500', bg: 'bg-red-50' }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500 mb-1 font-medium">{label}</p>
        <h3 className={`text-4xl font-bold ${styles[color].text}`}>{value}</h3>
      </div>
      <div className={`w-12 h-12 ${styles[color].bg} rounded-xl flex items-center justify-center ${styles[color].text} font-bold italic text-lg`}>
        {initial}
      </div>
    </div>
  );
}


function AbsensiPage({ onAdd, currentData, user }: { onAdd: (s: Attendance['status']) => Attendance | undefined, currentData: Attendance[], user: User }) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastStatus, setLastStatus] = useState<Attendance['status'] | null>(null);

  const handleAction = (status: Attendance['status']) => {
    onAdd(status);
    setLastStatus(status);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <div className="grid grid-cols-12 gap-8 max-w-6xl mx-auto">
      {/* ABSENSI FORM */}
      <div className="col-span-12 lg:col-span-5 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-fit">
        <h4 className="font-bold mb-4 flex items-center text-slate-800 text-lg">
          <span className="w-1.5 h-5 bg-blue-600 rounded mr-3"></span>
          Input Absensi Hari Ini
        </h4>
        <p className="text-xs text-slate-400 mb-8 italic leading-relaxed">
          Sistem mencatat kehadiran secara mandiri ke dalam session browser Anda. 
          Pastikan memilih status yang sesuai dengan kondisi rill Anda.
        </p>
        
        <div className="space-y-4">
          <button 
            onClick={() => handleAction('Hadir')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition shadow-lg shadow-blue-100 flex items-center justify-center gap-3 active:scale-[0.98]"
          >
            <CheckCircle size={20} />
            <span>KONFIRMASI HADIR</span>
          </button>
          
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleAction('Izin')}
              className="bg-amber-100 hover:bg-amber-200 text-amber-700 font-bold py-4 px-4 rounded-xl transition active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <AlertCircle size={18} />
              IZIN
            </button>
            <button 
              onClick={() => handleAction('Sakit')}
              className="bg-red-100 hover:bg-red-200 text-red-700 font-bold py-4 px-4 rounded-xl transition active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Clock size={18} />
              SAKIT
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showSuccess && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-8 p-4 bg-green-50 border border-green-100 rounded-xl overflow-hidden"
            >
              <div className="flex items-center text-green-700 text-sm mb-1">
                <CheckCircle size={18} className="mr-2" />
                <span className="font-bold">Berhasil Dicatat!</span>
              </div>
              <p className="text-xs text-green-600 ml-6">Absensi <span className="font-bold uppercase">{lastStatus}</span> disimpan pukul {new Date().toLocaleTimeString('id-ID')} WIB</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* QUICK HISTORY */}
      <div className="col-span-12 lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold flex items-center text-slate-800 text-lg">
              <span className="w-1.5 h-5 bg-blue-600 rounded mr-3"></span>
              Aktivitas Terbaru
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-slate-400 uppercase tracking-[0.1em] border-b border-slate-50">
                  <th className="pb-4 font-bold">Tanggal</th>
                  <th className="pb-4 font-bold">Waktu</th>
                  <th className="pb-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium">
                {currentData.filter(d => d.username === user.username).slice(0, 6).map(item => (
                  <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 text-slate-600">{item.date}</td>
                    <td className="py-4 font-mono text-slate-500 text-xs">{item.time}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider ${
                        item.status === 'Hadir' ? 'bg-green-100 text-green-700' :
                        item.status === 'Izin' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {currentData.filter(d => d.username === user.username).length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-20 text-center text-slate-300 font-medium italic">Belum ada data hadir harini</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
      </div>
    </div>
  );
}


function AbsensiButton({ label, onClick, icon, color, description }: { label: string, status: string, onClick: () => void, icon: React.ReactNode, color: 'blue' | 'amber' | 'red', description: string }) {
  const variants = {
    blue: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
    amber: 'bg-amber-500 hover:bg-amber-600 shadow-amber-200',
    red: 'bg-red-500 hover:bg-red-600 shadow-red-200'
  };

  return (
    <button 
      onClick={onClick}
      className="group w-full text-left bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col gap-6"
    >
      <div className={`p-4 w-16 h-16 flex items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110 ${variants[color]}`}>
        {icon}
      </div>
      <div>
        <h4 className="text-2xl font-black text-gray-900 tracking-tight">{label}</h4>
        <p className="text-xs text-gray-400 mt-2 leading-relaxed font-medium">{description}</p>
      </div>
      <div className={`mt-auto pt-4 border-t border-gray-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity`}>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${color === 'blue' ? 'text-blue-600' : color === 'amber' ? 'text-amber-600' : 'text-red-500'}`}>Klik Untuk Absen</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${color === 'blue' ? 'bg-blue-50 text-blue-600' : color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'}`}>
           <CheckCircle size={14} />
        </div>
      </div>
    </button>
  );
}

function RiwayatPage({ data, user }: { data: Attendance[], user: User }) {
  const userData = data.filter(d => d.username === user.username);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center">
             <span className="w-1.5 h-6 bg-blue-600 rounded mr-3"></span>
             Riwayat Kehadiran Lengkap
          </h3>
          <p className="text-sm text-slate-400 font-medium mt-1">Daftar rekaman absensi Anda yang tersimpan di session browser.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Tanggal</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Waktu</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Metode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {userData.length > 0 ? (
                userData.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-mono text-slate-300 font-bold">#{item.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-slate-700">{item.date}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono text-blue-600 font-bold">{item.time}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`
                        inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider
                        ${item.status === 'Hadir' ? 'bg-green-100 text-green-700' : 
                          item.status === 'Izin' ? 'bg-amber-100 text-amber-700' : 
                          'bg-red-100 text-red-700'}
                      `}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <span className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">Self-Attendance</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                       <div className="p-5 bg-slate-50 rounded-full text-slate-200">
                         <History size={48} />
                       </div>
                       <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Data Belum Tersedia</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


function AdminPage() {
  const dummyUsers = [
    { id: 1, name: 'Admin Utama', username: 'admin', role: 'Administrator', status: 'Aktif' },
    { id: 2, name: 'Dr. Budi Santoso', username: 'dosen', role: 'Dosen', status: 'Aktif' },
    { id: 3, name: 'Aldi Taher', username: 'mahasiswa', role: 'Mahasiswa', status: 'Aktif' },
    { id: 4, name: 'Siska Kohl', username: 'siska', role: 'Mahasiswa', status: 'Non-Aktif' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">Kelola Pengguna</h3>
          <p className="text-sm text-gray-400 font-medium">Kelola akses, peran, dan status akun dalam sistem.</p>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2">
           <ShieldCheck size={18} /> Tambah User Baru
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 font-bold text-[10px] text-gray-400 uppercase tracking-[0.2em]">
              <th className="px-6 py-5">Nama Lengkap</th>
              <th className="px-6 py-5">Username</th>
              <th className="px-6 py-5">Peran</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {dummyUsers.map(u => (
              <tr key={u.id} className="hover:bg-gray-50/50 transition-all group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold text-sm">
                       {u.name.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-gray-800">{u.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                   <p className="text-xs text-gray-400 font-mono tracking-tight underline decoration-gray-200 decoration-offset-2">@{u.username}</p>
                </td>
                <td className="px-6 py-5">
                   <span className="text-xs font-bold text-gray-600">{u.role}</span>
                </td>
                <td className="px-6 py-5">
                   <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                     u.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                   }`}>
                      <div className={`w-1 h-1 rounded-full ${u.status === 'Aktif' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      {u.status}
                   </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      Edit
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
