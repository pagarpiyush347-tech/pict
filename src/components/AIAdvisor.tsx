import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, TrendingUp, Lightbulb, AlertCircle, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIAdvisor() {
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
    { icon: TrendingUp, text: 'Analyze my portfolio performance', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { icon: Lightbulb, text: 'Suggest diversification strategies', color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { icon: AlertCircle, text: 'What are my investment risks?', color: 'bg-yellow-50 text-yellow-600 border-yellow-200' },
    { icon: Sparkles, text: 'Best stocks to buy now?', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">AI Investment Advisor</h1>
          <p className="text-gray-500">Get personalized investment advice powered by AI</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickQuestions.map((question, index) => {
          const Icon = question.icon;
          return (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question.text)}
              className={`p-4 rounded-xl border-2 ${question.color} hover:shadow-md transition-all text-left`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <p className="text-sm">{question.text}</p>
            </button>
          );
        })}
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {/* Chat Messages */}
        <div className="h-[500px] overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.sender === 'ai' 
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
                  : 'bg-gray-900'
              }`}>
                {message.sender === 'ai' ? (
                  <Bot className="w-5 h-5 text-white" />
                ) : (
                  <User className="w-5 h-5 text-white" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`flex-1 max-w-[80%] ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block p-4 rounded-2xl ${
                  message.sender === 'ai'
                    ? 'bg-gray-50 text-gray-900'
                    : 'bg-gray-900 text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
                <p className="text-xs text-gray-400 mt-1 px-2">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about investments..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <button
              onClick={() => handleSendMessage()}
              className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}