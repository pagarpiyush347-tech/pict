import { Question, UserAnswer } from '../InvestmentQuiz';
import { Trophy, Clock, CheckCircle, XCircle, RotateCcw, TrendingUp, Award } from 'lucide-react';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  totalTime: number;
  onRetake: () => void;
}

export function QuizResults({ questions, userAnswers, totalTime, onRetake }: QuizResultsProps) {
  const correctAnswers = userAnswers.filter(a => a.isCorrect).length;
  const score = Math.round((correctAnswers / questions.length) * 100);
  
  const getScoreGrade = () => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600', message: 'Outstanding! You\'re an investment expert!' };
    if (score >= 80) return { grade: 'A', color: 'text-green-600', message: 'Excellent work! Strong financial knowledge!' };
    if (score >= 70) return { grade: 'B', color: 'text-blue-600', message: 'Good job! You understand the basics well!' };
    if (score >= 60) return { grade: 'C', color: 'text-yellow-600', message: 'Fair! Keep learning and improving!' };
    return { grade: 'D', color: 'text-red-600', message: 'Keep practicing! Every attempt makes you better!' };
  };

  const scoreGrade = getScoreGrade();

  const categoryPerformance = questions.reduce((acc, question, index) => {
    const category = question.category;
    if (!acc[category]) {
      acc[category] = { correct: 0, total: 0 };
    }
    acc[category].total++;
    if (userAnswers[index]?.isCorrect) {
      acc[category].correct++;
    }
    return acc;
  }, {} as Record<string, { correct: number; total: number }>);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl mb-4">
          <Trophy className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl text-gray-900 mb-2">Quiz Complete! 🎉</h1>
        <p className="text-xl text-gray-600">Here's how you performed</p>
      </div>

      {/* Score Card */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border-2 border-purple-200 p-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Score */}
          <div className="text-center">
            <div className={`text-6xl mb-2 ${scoreGrade.color}`}>
              {score}%
            </div>
            <div className={`text-3xl mb-2 ${scoreGrade.color}`}>
              {scoreGrade.grade}
            </div>
            <p className="text-sm text-gray-600">{scoreGrade.message}</p>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Correct Answers</p>
                  <p className="text-xl text-gray-900">{correctAnswers} / {questions.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Wrong Answers</p>
                  <p className="text-xl text-gray-900">{questions.length - correctAnswers} / {questions.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Time */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Time</p>
                  <p className="text-xl text-gray-900">{Math.floor(totalTime / 60)}m {totalTime % 60}s</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Avg. Time/Question</p>
                  <p className="text-xl text-gray-900">{Math.round(totalTime / questions.length)}s</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <h2 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-purple-600" />
          Performance by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(categoryPerformance).map(([category, stats]) => {
            const percentage = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={category} className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-900 mb-2">{category}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {stats.correct} / {stats.total}
                  </span>
                  <span className={`text-sm font-medium ${
                    percentage >= 75 ? 'text-green-600' : percentage >= 50 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className={`h-2 rounded-full ${
                      percentage >= 75 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Review */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <h2 className="text-xl text-gray-900 mb-6">📝 Detailed Review</h2>
        <div className="space-y-6">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer?.isCorrect;
            
            return (
              <div key={question.id} className={`p-6 rounded-xl border-2 ${
                isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isCorrect ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-gray-500">Q{index + 1}</span>
                      <span className="px-2 py-1 text-xs bg-white rounded">
                        {question.category}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded ${
                        question.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                        question.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {question.difficulty}
                      </span>
                    </div>
                    <h3 className="text-gray-900 mb-3">{question.question}</h3>
                    
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optIndex) => {
                        const isUserAnswer = userAnswer?.selectedAnswer === optIndex;
                        const isCorrectOption = optIndex === question.correctAnswer;
                        
                        return (
                          <div
                            key={optIndex}
                            className={`p-3 rounded-lg ${
                              isCorrectOption
                                ? 'bg-green-100 border border-green-300'
                                : isUserAnswer && !isCorrect
                                ? 'bg-red-100 border border-red-300'
                                : 'bg-white border border-gray-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-700">
                                {String.fromCharCode(65 + optIndex)}.
                              </span>
                              <span className={`text-sm ${
                                isCorrectOption ? 'text-green-900 font-medium' :
                                isUserAnswer && !isCorrect ? 'text-red-900' :
                                'text-gray-700'
                              }`}>
                                {option}
                              </span>
                              {isCorrectOption && (
                                <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />
                              )}
                              {isUserAnswer && !isCorrect && (
                                <XCircle className="w-4 h-4 text-red-600 ml-auto" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-4 bg-white rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">💡 Explanation:</p>
                      <p className="text-sm text-gray-800">{question.explanation}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={onRetake}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all flex items-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
