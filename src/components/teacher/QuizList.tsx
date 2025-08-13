import React from 'react';
import { Quiz } from '../../types';
import { Clock, Users, Award, Calendar } from 'lucide-react';

interface QuizListProps {
  quizzes: Quiz[];
  showActions: boolean;
}

const QuizList: React.FC<QuizListProps> = ({ quizzes, showActions }) => {
  return (
    <div className="space-y-4">
      {quizzes.map((quiz) => (
        <div key={quiz.id} className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">{quiz.title}</h3>
              <p className="text-gray-400 mb-4">{quiz.description}</p>
            </div>
            {showActions && (
              <div className="flex space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  quiz.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {quiz.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Created {quiz.createdAt.toLocaleDateString()}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              {quiz.duration} minutes
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2" />
              {quiz.questions.length} questions
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuizList;