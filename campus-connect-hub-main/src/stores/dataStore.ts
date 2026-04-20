import { create } from 'zustand';

export const DEPARTMENTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'Other'] as const;
export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'] as const;
export type Department = typeof DEPARTMENTS[number];
export type Year = typeof YEARS[number];

export interface Announcement {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  createdAt: string;
  isImportant: boolean;
  department: Department;
  year: Year;
  isForAll: boolean;
}

export interface Schedule {
  id: string;
  title: string;
  date: string;
  type: 'exam' | 'holiday' | 'event';
  department: Department;
  year: Year;
}

export interface Material {
  id: string;
  title: string;
  fileURL: string;
  uploadedBy: string;
  createdAt: string;
  fileType: string;
  department: Department;
  year: Year;
}

export interface Notification {
  id: string;
  message: string;
  userId: string;
  isRead: boolean;
  createdAt: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'student';
  department: Department;
  year: Year;
  createdAt: string;
}

interface DataState {
  announcements: Announcement[];
  schedules: Schedule[];
  materials: Material[];
  notifications: Notification[];
  users: AppUser[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addAnnouncement: (a: Omit<Announcement, 'id' | 'createdAt'>) => void;
  updateAnnouncement: (id: string, data: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  addSchedule: (s: Omit<Schedule, 'id'>) => void;
  deleteSchedule: (id: string) => void;
  addMaterial: (m: Omit<Material, 'id' | 'createdAt'>) => void;
  deleteMaterial: (id: string) => void;
  addUser: (u: Omit<AppUser, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, data: Partial<AppUser>) => void;
  deleteUser: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useDataStore = create<DataState>((set) => ({
  announcements: [
    { id: '1', title: 'Mid-Semester Exams Schedule Released', description: 'The mid-semester examination schedule for all departments has been released. Please check the academic calendar for detailed dates and timings.', createdBy: 'Dr. Rajesh Kumar', createdAt: '2026-03-22T10:00:00Z', isImportant: true, department: 'CSE', year: '2nd Year', isForAll: true },
    { id: '2', title: 'Annual Sports Day – March 28', description: 'RRASE College of Engineering annual sports day will be held on March 28. All students are encouraged to participate.', createdBy: 'Prof. Anitha S', createdAt: '2026-03-21T14:00:00Z', isImportant: false, department: 'CSE', year: '1st Year', isForAll: true },
    { id: '3', title: 'Workshop on AI & Machine Learning', description: 'A two-day workshop on AI & ML will be conducted by the CSE department. Registration is open until March 25.', createdBy: 'Dr. Rajesh Kumar', createdAt: '2026-03-20T09:00:00Z', isImportant: true, department: 'CSE', year: '3rd Year', isForAll: false },
    { id: '4', title: 'Library Hours Extended', description: 'Library will remain open until 9 PM during exam preparation weeks. Make the most of the extended hours.', createdBy: 'Admin Office', createdAt: '2026-03-19T08:00:00Z', isImportant: false, department: 'IT', year: '2nd Year', isForAll: true },
  ],
  schedules: [
    { id: '1', title: 'Mid-Semester Exams Begin', date: '2026-04-01', type: 'exam', department: 'CSE', year: '2nd Year' },
    { id: '2', title: 'Tamil New Year Holiday', date: '2026-04-14', type: 'holiday', department: 'CSE', year: '1st Year' },
    { id: '3', title: 'Annual Sports Day', date: '2026-03-28', type: 'event', department: 'CSE', year: '1st Year' },
    { id: '4', title: 'AI/ML Workshop', date: '2026-03-26', type: 'event', department: 'CSE', year: '3rd Year' },
    { id: '5', title: 'End-Semester Exams', date: '2026-05-10', type: 'exam', department: 'ECE', year: '4th Year' },
  ],
  materials: [
    { id: '1', title: 'Data Structures Notes - Unit 1', fileURL: '#', uploadedBy: 'Prof. Anitha S', createdAt: '2026-03-20T10:00:00Z', fileType: 'PDF', department: 'CSE', year: '2nd Year' },
    { id: '2', title: 'Operating Systems Lab Manual', fileURL: '#', uploadedBy: 'Prof. Anitha S', createdAt: '2026-03-18T10:00:00Z', fileType: 'PDF', department: 'CSE', year: '3rd Year' },
    { id: '3', title: 'Mathematics III Formula Sheet', fileURL: '#', uploadedBy: 'Dr. Meena R', createdAt: '2026-03-15T10:00:00Z', fileType: 'PDF', department: 'IT', year: '2nd Year' },
  ],
  notifications: [
    { id: '1', message: 'New announcement: Mid-Semester Exams Schedule Released', userId: '3', isRead: false, createdAt: '2026-03-22T10:00:00Z' },
    { id: '2', message: 'New material uploaded: Data Structures Notes - Unit 1', userId: '3', isRead: false, createdAt: '2026-03-20T10:00:00Z' },
    { id: '3', message: 'Reminder: AI/ML Workshop registration closes March 25', userId: '3', isRead: true, createdAt: '2026-03-19T08:00:00Z' },
  ],
  users: [
    { id: '1', name: 'Dr. Rajesh Kumar', email: 'admin@campconnect.edu', role: 'admin', department: 'CSE', year: '1st Year', createdAt: '2026-01-01T00:00:00Z' },
    { id: '2', name: 'Prof. Anitha S', email: 'staff@campconnect.edu', role: 'staff', department: 'CSE', year: '2nd Year', createdAt: '2026-01-15T00:00:00Z' },
    { id: '3', name: 'Arjun M', email: 'student@campconnect.edu', role: 'student', department: 'CSE', year: '3rd Year', createdAt: '2026-02-01T00:00:00Z' },
    { id: '4', name: 'Dr. Meena R', email: 'meena@campconnect.edu', role: 'staff', department: 'IT', year: '2nd Year', createdAt: '2026-01-20T00:00:00Z' },
    { id: '5', name: 'Priya K', email: 'priya@campconnect.edu', role: 'student', department: 'ECE', year: '2nd Year', createdAt: '2026-02-10T00:00:00Z' },
    { id: '6', name: 'Karthik V', email: 'karthik@campconnect.edu', role: 'student', department: 'MECH', year: '1st Year', createdAt: '2026-02-15T00:00:00Z' },
  ],
  searchQuery: '',

  setSearchQuery: (q) => set({ searchQuery: q }),

  addAnnouncement: (a) =>
    set((s) => ({
      announcements: [{ ...a, id: uid(), createdAt: new Date().toISOString() }, ...s.announcements],
    })),
  updateAnnouncement: (id, data) =>
    set((s) => ({
      announcements: s.announcements.map((a) => (a.id === id ? { ...a, ...data } : a)),
    })),
  deleteAnnouncement: (id) =>
    set((s) => ({ announcements: s.announcements.filter((a) => a.id !== id) })),

  addSchedule: (sc) =>
    set((s) => ({ schedules: [...s.schedules, { ...sc, id: uid() }] })),
  deleteSchedule: (id) =>
    set((s) => ({ schedules: s.schedules.filter((sc) => sc.id !== id) })),

  addMaterial: (m) =>
    set((s) => ({
      materials: [{ ...m, id: uid(), createdAt: new Date().toISOString() }, ...s.materials],
    })),
  deleteMaterial: (id) =>
    set((s) => ({ materials: s.materials.filter((m) => m.id !== id) })),

  addUser: (u) =>
    set((s) => ({ users: [...s.users, { ...u, id: uid(), createdAt: new Date().toISOString() }] })),
  updateUser: (id, data) =>
    set((s) => ({ users: s.users.map((u) => (u.id === id ? { ...u, ...data } : u)) })),
  deleteUser: (id) =>
    set((s) => ({ users: s.users.filter((u) => u.id !== id) })),

  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    })),
  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
    })),
}));
