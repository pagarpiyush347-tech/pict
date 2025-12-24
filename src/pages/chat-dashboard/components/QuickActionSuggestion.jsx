import React from 'react';
import { Sparkles } from 'lucide-react';

export default function QuickActionSuggestion({ suggestions, onSelectSuggestion }) {
  return (
    <div className="p-4 border-t border-gray-200">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-purple-600" />
        <p className="text-sm text-gray-600">Quick actions</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelectSuggestion(suggestion)}
            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
