import { Brain, Clock, Trophy, TrendingUp, Target, Zap } from 'lucide-react';

interface QuizWelcomeProps {
  onStart: () => void;
  totalQuestions: number;
}

export function QuizWelcome({ onStart, totalQuestions }: QuizWelcomeProps) {
  const features = [
    {
      icon: Brain,
      title: '11 Questions',
      description: 'Covering 8 key investment topics'
    },
    {
      icon: Clock,
      title: '30 Seconds',
      description: 'Per question - stay focused!'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Learn immediately after each answer'
    },
    {
      icon: Trophy,
      title: 'Detailed Results',
      description: 'Review all answers with explanations'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-4">
          <Brain className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl text-gray-900 mb-3">Investment Quiz</h1>
        <p className="text-xl text-gray-600">
          Test your financial knowledge and learn investing concepts
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
              <div className="inline-block p-3 bg-purple-50 rounded-lg mb-3">
                <Icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* Start Button */}
      <div className="text-center">
        <button
          onClick={onStart}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg"
        >
          <span className="text-lg">Start Quiz Now 🚀</span>
        </button>
        <p className="text-sm text-gray-500 mt-3">
          Takes about 5-6 minutes to complete
        </p>
      </div>
    </div>
  );
}