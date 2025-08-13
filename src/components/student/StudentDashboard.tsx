import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useQuiz } from '../../contexts/QuizContext';
import { BookOpen, Award, Clock, TrendingUp } from 'lucide-react';
import QuizCard from './QuizCard';
import QuizAttempts from './QuizAttempts';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts } = useQuiz();
  const [activeTab, setActiveTab] = useState<'available' | 'attempts'>('available');

  const myAttempts = attempts.filter(attempt => attempt.studentId === user?.id);
  const availableQuizzes = quizzes.filter(quiz => quiz.isActive);
  
  const avgScore = myAttempts.length > 0 
    ? Math.round(myAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / myAttempts.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Student Dashboard</h1>
        <p className="text-gray-400">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Available Quizzes</p>
              <p className="text-3xl font-bold">{availableQuizzes.length}</p>
            </div>
            <BookOpen className="w-10 h-10 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Completed</p>
              <p className="text-3xl font-bold">{myAttempts.length}</p>
            </div>
            <Award className="w-10 h-10 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Average Score</p>
              <p className="text-3xl font-bold">{avgScore}%</p>
            </div>
            <TrendingUp className="w-10 h-10 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Time Spent</p>
              <p className="text-3xl font-bold">
                {Math.round(myAttempts.reduce((sum, attempt) => sum + attempt.timeSpent, 0) / 60)}m
              </p>
            </div>
            <Clock className="w-10 h-10 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-800 mb-8">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('available')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'available'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
            }`}
          >
            Available Quizzes
          </button>
          <button
            onClick={() => setActiveTab('attempts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'attempts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
            }`}
          >
            My Attempts
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'available' && (
        <div>
          {availableQuizzes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableQuizzes.map(quiz => (
                <QuizCard key={quiz.id} quiz={quiz} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-black rounded-xl shadow-sm border border-gray-800">
              <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No quizzes available at the moment</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'attempts' && <QuizAttempts attempts={myAttempts} />}
    </div>
  );
};

export default StudentDashboard;