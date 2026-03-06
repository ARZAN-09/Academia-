export interface ScheduleClass {
  id: string;
  subject: string;
  code: string;
  professor: string;
  room: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  day: string;       // Monday, Tuesday, etc.
  color: string;
}

export interface AttendanceRecord {
  id: string;
  subject: string;
  totalClasses: number;
  attendedClasses: number;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Books' | 'Subscriptions' | 'Entertainment' | 'Rent' | 'Other';
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  deadline?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'PDF' | 'Website' | 'Video' | 'Other';
  link: string;
  subject?: string;
}

export interface AppState {
  user: { name: string; email: string } | null;
  currency: 'USD' | 'INR' | 'EUR' | 'GBP';
  schedule: ScheduleClass[];
  attendance: AttendanceRecord[];
  expenses: Expense[];
  notes: Note[];
  tasks: Task[];
  resources: Resource[];
  
  // Actions
  login: (name: string, email: string) => void;
  logout: () => void;
  setCurrency: (currency: 'USD' | 'INR' | 'EUR' | 'GBP') => void;
  
  addClass: (newClass: ScheduleClass) => void;
  updateClass: (id: string, updatedClass: Partial<ScheduleClass>) => void;
  deleteClass: (id: string) => void;
  
  addAttendance: (record: AttendanceRecord) => void;
  updateAttendance: (id: string, attended: boolean) => void;
  deleteAttendance: (id: string) => void;
  renameAttendance: (id: string, subject: string) => void;
  
  addExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
  
  addNote: (note: Note) => void;
  updateNote: (id: string, updatedNote: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;
  updateTask: (id: string, updatedTask: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  addResource: (resource: Resource) => void;
  deleteResource: (id: string) => void;
}
