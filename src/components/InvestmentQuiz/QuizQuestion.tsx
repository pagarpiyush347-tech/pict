import { useState, useEffect } from 'react';
import { Question, UserAnswer } from '../InvestmentQuiz';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedAnswer: number) => void;
  userAnswer?: UserAnswer;
}

export function QuizQuestion({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  userAnswer 
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    setSelectedAnswer(null);
    setTimeLeft(30);
  }, [question.id]);

  useEffect(() => {
    if (selectedAnswer !== null) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          // Auto-submit with no answer (-1)
          handleAnswerSelect(-1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedAnswer]);

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    onAnswer(index);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 20) return 'text-green-600';
    if (timeLeft > 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  const isAnswered = selectedAnswer !== null;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm text-gray-600">
            {Math.round((questionNumber / totalQuestions) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs ${getDifficultyColor(question.difficulty)}`}>
              {question.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-700">
              {question.category}
            </span>
          </div>
          <div className={`flex items-center gap-2 ${getTimerColor()}`}>
            <Clock className="w-5 h-5" />
            <span className="text-xl font-mono">{timeLeft}s</span>
          </div>
        </div>

        {/* Question */}
        <h2 className="text-2xl text-gray-900 mb-8">
          {question.question}
        </h2>

        {/* Options */}
        <div className="space-y-4 mb-8">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            const showResult = isAnswered;

            let buttonStyle = 'bg-white border-2 border-gray-200 hover:border-purple-300';
            
            if (showResult) {
              if (isCorrect) {
                buttonStyle = 'bg-green-50 border-2 border-green-500';
              } else if (isSelected && !isCorrect) {
                buttonStyle = 'bg-red-50 border-2 border-red-500';
              } else {
                buttonStyle = 'bg-gray-50 border-2 border-gray-200';
              }
            } else if (isSelected) {
              buttonStyle = 'bg-purple-50 border-2 border-purple-500';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-xl text-left transition-all ${buttonStyle} ${
                  !isAnswered ? 'hover:scale-102 cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      showResult && isCorrect
                        ? 'bg-green-100 text-green-700'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className={`text-gray-900 ${
                      showResult && isCorrect ? 'font-medium' : ''
                    }`}>
                      {option}
                    </span>
                  </div>
                  {showResult && isCorrect && (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isAnswered && (
          <div className={`p-6 rounded-xl border-2 animate-fadeIn ${
            selectedAnswer === question.correctAnswer
              ? 'bg-green-50 border-green-200'
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                {selectedAnswer === question.correctAnswer ? (
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-lg">💡</span>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className={`mb-2 ${
                  selectedAnswer === question.correctAnswer
                    ? 'text-green-900'
                    : 'text-blue-900'
                }`}>
                  {selectedAnswer === question.correctAnswer
                    ? '🎉 Correct! Well done!'
                    : '📚 Learn from this:'
                  }
                </h3>
                <p className={`text-sm ${
                  selectedAnswer === question.correctAnswer
                    ? 'text-green-800'
                    : 'text-blue-800'
                }`}>
                  {question.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Auto-advance message */}
      {isAnswered && (
        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Moving to next question automatically...
          </p>
        </div>
      )}
    </div>
  );
}
