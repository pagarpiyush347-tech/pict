import React from 'react';

export default function ChatMessage({ message, isUser }) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[70%] p-4 rounded-lg ${
        isUser 
          ? 'bg-gray-800 text-white' 
          : 'bg-gray-100 text-gray-900'
      }`}>
        {message}
      </div>
    </div>
  );
}