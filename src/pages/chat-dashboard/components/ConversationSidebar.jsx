import React from 'react';
import { MessageSquare, Plus, Clock, X } from 'lucide-react';

export default function ConversationSidebar({ conversations, activeConversation, onSelectConversation, onNewConversation }) {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={onNewConversation}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Chat
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="text-gray-600 text-sm font-medium mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Recent Conversations
        </h3>
        <div className="space-y-2">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelectConversation(conv.id)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                activeConversation === conv.id
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4" />
                <p className="text-sm font-medium truncate">{conv.title}</p>
              </div>
              <p className="text-xs text-gray-500">{conv.timestamp}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
