import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useQuiz } from '../../contexts/QuizContext';
import { Plus, BookOpen, Users, Award, Eye } from 'lucide-react';
import QuizForm from './QuizForm';
import QuizList from './QuizList';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts } = useQuiz();
  const [activeTab, setActiveTab] = useState<'overview' | 'create' | 'manage'>('overview');

  const myQuizzes = quizzes.filter(quiz => quiz.teacherId === user?.id);
  const totalAttempts = attempts.filter(attempt => 
    myQuizzes.some(quiz => quiz.id === attempt.quizId)
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'create', label: 'Create Quiz', icon: Plus },
    { id: 'manage', label: 'Manage Quizzes', icon: BookOpen }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Teacher Dashboard</h1>
        <p className="text-gray-400">Welcome back, {user?.name}!</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-800 mb-8">
        <nav className="flex space-x-8">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Quizzes</p>
                  <p className="text-3xl font-bold">{myQuizzes.length}</p>
                </div>
                <BookOpen className="w-10 h-10 text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Total Attempts</p>
                  <p className="text-3xl font-bold">{totalAttempts.length}</p>
                </div>
                <Users className="w-10 h-10 text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Avg. Score</p>
                  <p className="text-3xl font-bold">
                    {totalAttempts.length > 0 
                      ? Math.round(totalAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / totalAttempts.length)
                      : 0}%
                  </p>
                </div>
                <Award className="w-10 h-10 text-purple-200" />
              </div>
            </div>
          </div>

          {/* Recent Quizzes */}
          <div className="bg-black rounded-xl shadow-sm border border-gray-800 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Recent Quizzes</h2>
            {myQuizzes.length > 0 ? (
              <QuizList quizzes={myQuizzes.slice(0, 3)} showActions={false} />
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No quizzes created yet</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Create Your First Quiz
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'create' && <QuizForm />}
      
      {activeTab === 'manage' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Manage Quizzes</h2>
            <button
              onClick={() => setActiveTab('create')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Quiz
            </button>
          </div>
          {myQuizzes.length > 0 ? (
            <QuizList quizzes={myQuizzes} showActions={true} />
          ) : (
            <div className="text-center py-12 bg-black rounded-xl shadow-sm border border-gray-800">
              <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No quizzes found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;