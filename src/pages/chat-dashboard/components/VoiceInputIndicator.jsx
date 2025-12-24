import React from 'react';
import { Mic } from 'lucide-react';

export default function VoiceInputIndicator({ isListening }) {
  if (!isListening) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl text-center">
        <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
          <Mic className="w-10 h-10 text-red-600 animate-pulse" />
        </div>
        <p className="text-gray-900 font-medium">Listening...</p>
        <p className="text-gray-600 text-sm mt-1">Speak now</p>
      </div>
    </div>
  );
}