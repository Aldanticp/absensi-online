/**
 * Types for the Attendance System
 */

export type Role = 'mahasiswa' | 'dosen' | 'admin';

export interface User {
  username: string;
  role: Role;
}

export interface Attendance {
  id: string;
  username: string;
  date: string;
  time: string;
  status: 'Hadir' | 'Izin' | 'Sakit';
  timestamp: number;
}

export interface AuthSession {
  user: User | null;
  isAuthenticated: boolean;
}
