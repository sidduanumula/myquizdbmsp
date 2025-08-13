import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trophy, Clock, CheckCircle, XCircle, Home, RotateCcw } from 'lucide-react';

const QuizResults: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { quiz, answers, score, correctAnswers, timeSpent } = location.state || {};

  if (!quiz) {
    navigate('/dashboard');
    return null;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (score >= 90) return 'Excellent work! 🎉';
    if (score >= 80) return 'Great job! 👏';
    if (score >= 60) return 'Good effort! 👍';
    return 'Keep practicing! 💪';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Results Header */}
      <div className="text-center mb-8">
        <div className="bg-black rounded-xl shadow-sm border border-gray-800 p-8">
          <Trophy className={`w-16 h-16 mx-auto mb-4 ${getScoreColor()}`} />
          <h1 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h1>
          <p className="text-xl text-gray-400 mb-4">{getScoreMessage()}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor()} mb-2`}>
                {score}%
              </div>
              <p className="text-gray-400">Final Score</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {correctAnswers}/{quiz.questions.length}
              </div>
              <p className="text-gray-400">Correct Answers</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {formatTime(timeSpent)}
              </div>
              <p className="text-gray-400">Time Taken</p>
            </div>
          </div>
        </div>
      </div>

      {/* Question Review */}
      <div className="bg-black rounded-xl shadow-sm border border-gray-800 p-6 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Question Review</h2>
        
        <div className="space-y-6">
          {quiz.questions.map((question: any, index: number) => {
            const userAnswer = answers[index];
            const correctAnswer = question.correctAnswer;
            const isCorrect = userAnswer === correctAnswer;
            
            return (
              <div key={question.id} className="border border-gray-800 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white flex-1">
                    {index + 1}. {question.question}
                  </h3>
                  <div className={`ml-4 flex items-center ${
                    isCorrect ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isCorrect ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <XCircle className="w-6 h-6" />
                    )}
                  </div>
                </div>
                
                <div className="space-y-3">
                  {question.options.map((option: string, optionIndex: number) => (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded-lg border-2 ${
                        optionIndex === correctAnswer
                          ? 'border-green-500 bg-green-50'
                          : optionIndex === userAnswer && !isCorrect
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-700 bg-gray-900 text-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex-1">{option}</span>
                        <div className="flex items-center space-x-2">
                          {optionIndex === correctAnswer && (
                            <span className="text-green-600 text-sm font-medium">Correct</span>
                          )}
                          {optionIndex === userAnswer && optionIndex !== correctAnswer && (
                            <span className="text-red-600 text-sm font-medium">Your Answer</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {question.explanation && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
                    <p className="text-blue-800">{question.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium"
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>
        
        <button
          onClick={() => navigate(`/quiz/${quiz.id}`)}
          className="flex items-center justify-center px-6 py-3 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-900 transition-all font-medium"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Retake Quiz
        </button>
      </div>
    </div>
  );
};

export default QuizResults;