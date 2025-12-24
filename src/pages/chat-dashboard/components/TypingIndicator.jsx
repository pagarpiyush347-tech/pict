import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 animate-slideIn">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-primary/20" />
        </div>
      </div>
      <div className="chat-bubble chat-bubble-ai">
        <div className="flex gap-1.5">
          {[...Array(3)]?.map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;