import React from 'react';
import { Quiz } from '../../types';
import { Clock, BookOpen, User, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuizCardProps {
  quiz: Quiz;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz }) => {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    navigate(`/quiz/${quiz.id}`);
  };

  return (
    <div className="bg-black rounded-xl shadow-sm border border-gray-800 p-6 hover:shadow-md transition-all transform hover:-translate-y-1">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-white mb-2">{quiz.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{quiz.description}</p>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-400">
          <User className="w-4 h-4 mr-2" />
          By {quiz.teacherName}
        </div>
        <div className="flex items-center text-sm text-gray-400">
          <Clock className="w-4 h-4 mr-2" />
          {quiz.duration} minutes
        </div>
        <div className="flex items-center text-sm text-gray-400">
          <BookOpen className="w-4 h-4 mr-2" />
          {quiz.questions.length} questions
        </div>
      </div>

      <button
        onClick={handleStartQuiz}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center font-medium transform hover:scale-105"
      >
        <Play className="w-5 h-5 mr-2" />
        Start Quiz
      </button>
    </div>
  );
};

export default QuizCard;