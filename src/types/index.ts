export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  teacherName: string;
  questions: Question[];
  duration: number; // in minutes
  createdAt: Date;
  isActive: boolean;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  studentName: string;
  answers: number[];
  score: number;
  completedAt: Date;
  timeSpent: number; // in seconds
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'teacher' | 'student') => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: 'teacher' | 'student') => Promise<boolean>;
  logout: () => void;
}

export interface QuizContextType {
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  createQuiz: (quiz: Omit<Quiz, 'id' | 'createdAt'>) => void;
  submitAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  getQuizzesByTeacher: (teacherId: string) => Quiz[];
  getAttemptsByStudent: (studentId: string) => QuizAttempt[];
}