import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, ScheduleClass, AttendanceRecord, Expense, Note, Task, Resource } from '../types';

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      currency: 'USD',
      schedule: [],
      attendance: [],
      expenses: [],
      notes: [],
      tasks: [],
      resources: [],

      login: (name, email) => set({ user: { name, email } }),
      logout: () => set({ user: null }),
      setCurrency: (currency) => set({ currency }),

      addClass: (newClass) => set((state) => ({ schedule: [...state.schedule, newClass] })),
      updateClass: (id, updatedClass) => set((state) => ({
        schedule: state.schedule.map((c) => (c.id === id ? { ...c, ...updatedClass } : c)),
      })),
      deleteClass: (id) => set((state) => ({ schedule: state.schedule.filter((c) => c.id !== id) })),

      addAttendance: (record) => set((state) => ({ attendance: [...state.attendance, record] })),
      updateAttendance: (id, attended) => set((state) => ({
        attendance: state.attendance.map((r) => {
          if (r.id === id) {
            return {
              ...r,
              totalClasses: r.totalClasses + 1,
              attendedClasses: attended ? r.attendedClasses + 1 : r.attendedClasses,
            };
          }
          return r;
        }),
      })),
      deleteAttendance: (id) => set((state) => ({ attendance: state.attendance.filter((r) => r.id !== id) })),
      renameAttendance: (id, subject) => set((state) => ({
        attendance: state.attendance.map((r) => (r.id === id ? { ...r, subject } : r)),
      })),

      addExpense: (expense) => set((state) => ({ expenses: [...state.expenses, expense] })),
      deleteExpense: (id) => set((state) => ({ expenses: state.expenses.filter((e) => e.id !== id) })),

      addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
      updateNote: (id, updatedNote) => set((state) => ({
        notes: state.notes.map((n) => (n.id === id ? { ...n, ...updatedNote } : n)),
      })),
      deleteNote: (id) => set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),

      addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      })),
      updateTask: (id, updatedTask) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updatedTask } : t)),
      })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

      addResource: (resource) => set((state) => ({ resources: [...state.resources, resource] })),
      deleteResource: (id) => set((state) => ({ resources: state.resources.filter((r) => r.id !== id) })),
    }),
    {
      name: 'academia-storage',
    }
  )
);
