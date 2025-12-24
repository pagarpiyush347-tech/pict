import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, MessageCircle, TrendingUp, Lightbulb, AlertCircle, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function FloatingAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Investment Advisor. I can help you with portfolio analysis, investment strategies, risk assessment, and market insights. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    { icon: TrendingUp, text: 'Analyze my portfolio', color: 'bg-blue-50 text-blue-600' },
    { icon: Lightbulb, text: 'Diversification tips', color: 'bg-purple-50 text-purple-600' },
    { icon: AlertCircle, text: 'Investment risks?', color: 'bg-yellow-50 text-yellow-600' },
    { icon: Sparkles, text: 'Best stocks now?', color: 'bg-emerald-50 text-emerald-600' },
  ];

  const aiResponses: { [key: string]: string } = {
    'portfolio': "Based on your current portfolio analysis, you have a well-diversified portfolio with 8 different assets. Your best performer is NVDA with +24.5% returns. However, I notice you have 44.3% allocated to real estate (housing), which might be too concentrated. Consider rebalancing to reduce risk. Your overall portfolio is up 4.69% with a Sharpe ratio of 1.42, indicating good risk-adjusted returns.",
    'diversification': "Here are my diversification recommendations:\n\n1. Reduce housing exposure from 44% to 30%\n2. Increase international stocks exposure (currently 0%)\n3. Add more bonds for stability (increase from current 12% to 20%)\n4. Consider adding REITs for real estate exposure without concentration risk\n5. Your crypto allocation at 8% is reasonable for growth, but ensure you're comfortable with the volatility.\n\nThis would create a more balanced 40% stocks, 30% real estate, 20% bonds, 10% alternatives mix.",
    'risk': "Your portfolio risk profile:\n\n⚠️ Risk Score: Medium-High (7/10)\n\n• Volatility: 18% (slightly above your comfort level)\n• Max Drawdown: -8.5% (acceptable)\n• Beta: 1.15 (more volatile than market)\n• Concentration Risk: HIGH (44% in one category)\n\nRecommendations:\n1. Reduce position sizes in top 3 holdings\n2. Add defensive stocks (utilities, consumer staples)\n3. Increase bond allocation\n4. Set stop-loss orders at -10% for high-risk positions",
    'stocks': "Based on current market conditions and your portfolio, here are my top stock recommendations:\n\n1. **AAPL (Apple)** - Strong fundamentals, solid dividend\n2. **MSFT (Microsoft)** - AI exposure, enterprise growth\n3. **JPM (JPMorgan)** - Financial sector strength\n4. **UNH (UnitedHealth)** - Healthcare defensive play\n5. **V (Visa)** - Payment processing growth\n\nAll are established companies with strong balance sheets, suitable for long-term growth. Consider dollar-cost averaging over 3 months to reduce timing risk.",
    'default': "I understand you're looking for investment advice. Could you please be more specific about what you'd like to know? I can help with:\n\n• Portfolio analysis and performance review\n• Investment strategy and asset allocation\n• Risk assessment and management\n• Stock recommendations and market insights\n• Tax optimization strategies\n• Retirement planning\n• Diversification strategies\n\nFeel free to ask me anything!"
  };

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('performance') || lowerMessage.includes('analyze')) {
      return aiResponses.portfolio;
    } else if (lowerMessage.includes('diversif') || lowerMessage.includes('allocation') || lowerMessage.includes('balance')) {
      return aiResponses.diversification;
    } else if (lowerMessage.includes('risk') || lowerMessage.includes('safe') || lowerMessage.includes('volatile')) {
      return aiResponses.risk;
    } else if (lowerMessage.includes('stock') || lowerMessage.includes('buy') || lowerMessage.includes('invest') || lowerMessage.includes('recommend')) {
      return aiResponses.stocks;
    } else {
      return aiResponses.default;
    }
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        text: getAIResponse(messageText),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-700 text-white rounded-full shadow-2xl hover:shadow-gray-800/50 hover:scale-110 transition-all flex items-center justify-center group animate-pulse"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <MessageCircle className="w-7 h-7 relative z-10 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></span>
          
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-white/20 blur-xl group-hover:bg-white/30 transition-all"></div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[420px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-800 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 p-4 flex items-center justify-between relative overflow-hidden">
            {/* Animated background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600/20 to-transparent animate-pulse"></div>
            
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-white rounded-full flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-gray-800" />
              </div>
              <div>
                <h3 className="text-white flex items-center gap-2">
                  AI Advisor
                  <span className="text-xs px-2 py-0.5 bg-emerald-500 rounded-full">Live</span>
                </h3>
                <p className="text-xs text-gray-300 flex items-center gap-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  Ready to assist
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/10 p-2 rounded-lg transition-all relative z-10 hover:rotate-90 duration-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Questions */}
          <div className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="grid grid-cols-2 gap-2">
              {quickQuestions.map((question, index) => {
                const Icon = question.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question.text)}
                    className={`p-2 rounded-lg ${question.color} text-xs hover:shadow-md hover:scale-105 transition-all text-left flex items-center gap-2 border border-gray-200`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{question.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-white to-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in slide-in-from-bottom-2 duration-300`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${
                  message.sender === 'ai' 
                    ? 'bg-gradient-to-br from-gray-700 to-gray-900 ring-2 ring-gray-300' 
                    : 'bg-gradient-to-br from-gray-800 to-gray-600 ring-2 ring-gray-400'
                }`}>
                  {message.sender === 'ai' ? (
                    <Bot className="w-4 h-4 text-white" />
                  ) : (
                    <User className="w-4 h-4 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div className={`flex-1 max-w-[75%] ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block p-3 rounded-2xl shadow-sm ${
                    message.sender === 'ai'
                      ? 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-900 border border-gray-200'
                      : 'bg-gradient-to-br from-gray-800 to-gray-900 text-white'
                  }`}>
                    <p className="text-xs whitespace-pre-line">{message.text}</p>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1 px-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2 animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center shadow-md ring-2 ring-gray-300">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gradient-to-br from-gray-100 to-gray-50 p-3 rounded-2xl border border-gray-200 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-3 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
              />
              <button
                onClick={() => handleSendMessage()}
                className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}