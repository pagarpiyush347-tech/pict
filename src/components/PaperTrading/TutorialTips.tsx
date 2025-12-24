import { Lightbulb, TrendingUp, Shield, BarChart3, Target, BookOpen } from 'lucide-react';

const tips = [
  {
    icon: TrendingUp,
    title: 'Buy Low, Sell High',
    description: 'The golden rule - Purchase stocks when prices are down and sell when they rise',
  },
  {
    icon: Shield,
    title: 'Manage Risk',
    description: "Don't invest all your money in one stock. Diversify across multiple companies",
  },
  {
    icon: Target,
    title: 'Set Goals',
    description: 'Know your target profit/loss before trading. Stick to your plan',
  },
  {
    icon: BarChart3,
    title: 'Read Charts',
    description: 'Green means price is going up, Red means going down. Watch the trends',
  },
  {
    icon: Lightbulb,
    title: 'Be Patient',
    description: 'Good trades take time. Don\'t panic sell on small drops',
  },
  {
    icon: BookOpen,
    title: 'Learn Daily',
    description: 'Practice improves your skills. Experiment with different strategies',
  },
];

export function TutorialTips() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-blue-600" />
        <h3 className="text-gray-900">Beginner Tips - Learn as You Trade</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 mb-1">{tip.title}</p>
                  <p className="text-xs text-gray-600">{tip.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
