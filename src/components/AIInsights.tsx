import { AlertCircle, CheckCircle, Brain, Info } from 'lucide-react';
import { Insight } from '../utils/aiInsights';

interface AIInsightsProps {
  insights: Insight[];
  onViewMore?: () => void;
}

export function AIInsights({ insights, onViewMore }: AIInsightsProps) {
  const topInsights = insights.slice(0, 3);

  const getInsightStyles = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-orange-50 border-l-4 border-l-orange-400';
      case 'success':
        return 'bg-emerald-50 border-l-4 border-l-emerald-400';
      case 'info':
        return 'bg-blue-50 border-l-4 border-l-blue-400';
      default:
        return 'bg-purple-50 border-l-4 border-l-purple-400';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-500 flex-shrink-0" />;
      default:
        return <Brain className="w-4 h-4 text-purple-500 flex-shrink-0" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
        </div>
        {onViewMore && (
          <button
            onClick={onViewMore}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-300 rounded-lg transition-colors"
          >
            View All
          </button>
        )}
      </div>

      {topInsights.length > 0 ? (
        <div className="space-y-3">
          {topInsights.map((insight, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg ${getInsightStyles(insight.type)}`}
            >
              <div className="flex items-start gap-3">
                {getIcon(insight.type)}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm">{insight.title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{insight.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
          <p className="text-sm font-medium">No insights available</p>
          <p className="text-xs mt-1">Add transactions to get AI insights!</p>
        </div>
      )}
    </div>
  );
}
