import React from 'react';
import { QuizAttempt } from '../../types';
import { Award, Clock, Calendar } from 'lucide-react';

interface QuizAttemptsProps {
  attempts: QuizAttempt[];
}

const QuizAttempts: React.FC<QuizAttemptsProps> = ({ attempts }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div>
      {attempts.length > 0 ? (
        <div className="space-y-4">
          {attempts.map(attempt => (
            <div key={attempt.id} className="bg-black border border-gray-800 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Quiz Attempt</h3>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(attempt.score)}`}>
                  {attempt.score}%
                </div>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-gray-400">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {attempt.completedAt.toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {Math.round(attempt.timeSpent / 60)} minutes
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-2" />
                  Score: {attempt.score}%
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-black rounded-xl shadow-sm border border-gray-800">
          <Award className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No quiz attempts yet</p>
        </div>
      )}
    </div>
  );
};

export default QuizAttempts;