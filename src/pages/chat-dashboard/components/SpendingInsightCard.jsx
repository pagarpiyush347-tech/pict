import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export default function SpendingInsightCard({ insight }) {
  const getIcon = () => {
    switch (insight.type) {
      case 'increase':
        return <TrendingUp className="w-5 h-5 text-red-600" />;
      case 'decrease':
        return <TrendingDown className="w-5 h-5 text-green-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-gray-50 rounded-lg">
          {getIcon()}
        </div>
        <div className="flex-1">
          <h4 className="text-gray-900 font-medium">{insight.title}</h4>
          <p className="text-gray-600 text-sm mt-1">{insight.description}</p>
        </div>
      </div>
    </div>
  );
}