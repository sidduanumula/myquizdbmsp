import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Quiz, QuizAttempt, QuizContextType } from '../types';

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};

interface QuizProviderProps {
  children: ReactNode;
}

export const QuizProvider: React.FC<QuizProviderProps> = ({ children }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: '1',
      title: 'JavaScript Fundamentals',
      description: 'Test your knowledge of JavaScript basics',
      teacherId: 'teacher1',
      teacherName: 'John Doe',
      questions: [
        {
          id: '1',
          question: 'What is the correct way to declare a variable in JavaScript?',
          options: ['var x = 5', 'variable x = 5', 'v x = 5', 'declare x = 5'],
          correctAnswer: 0,
          explanation: 'var, let, and const are the correct ways to declare variables in JavaScript.'
        },
        {
          id: '2',
          question: 'Which of the following is a JavaScript data type?',
          options: ['String', 'Boolean', 'Number', 'All of the above'],
          correctAnswer: 3,
          explanation: 'JavaScript has several data types including String, Boolean, Number, Object, and more.'
        }
      ],
      duration: 30,
      createdAt: new Date('2024-01-15'),
      isActive: true
    },
    {
      id: '2',
      title: 'React Hooks',
      description: 'Understanding React Hooks and their usage',
      teacherId: 'teacher1',
      teacherName: 'Jane Smith',
      questions: [
        {
          id: '3',
          question: 'Which hook is used to manage state in functional components?',
          options: ['useEffect', 'useState', 'useContext', 'useReducer'],
          correctAnswer: 1,
          explanation: 'useState is the primary hook for managing component state in React functional components.'
        }
      ],
      duration: 20,
      createdAt: new Date('2024-01-20'),
      isActive: true
    }
  ]);

  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  const createQuiz = (quiz: Omit<Quiz, 'id' | 'createdAt'>) => {
    const newQuiz: Quiz = {
      ...quiz,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date()
    };
    setQuizzes(prev => [...prev, newQuiz]);
  };

  const submitAttempt = (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: Math.random().toString(36).substr(2, 9),
      completedAt: new Date()
    };
    setAttempts(prev => [...prev, newAttempt]);
  };

  const getQuizzesByTeacher = (teacherId: string) => {
    return quizzes.filter(quiz => quiz.teacherId === teacherId);
  };

  const getAttemptsByStudent = (studentId: string) => {
    return attempts.filter(attempt => attempt.studentId === studentId);
  };

  return (
    <QuizContext.Provider value={{
      quizzes,
      attempts,
      createQuiz,
      submitAttempt,
      getQuizzesByTeacher,
      getAttemptsByStudent
    }}>
      {children}
    </QuizContext.Provider>
  );
};