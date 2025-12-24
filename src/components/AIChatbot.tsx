import { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, TrendingUp, PiggyBank, Target, BookOpen, ChevronDown } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const quickActions = [
  { icon: TrendingUp, label: 'Portfolio Analysis', action: 'analyze-portfolio' },
  { icon: PiggyBank, label: 'Budget Tips', action: 'budget-tips' },
  { icon: Target, label: 'Goal Planning', action: 'goal-planning' },
  { icon: BookOpen, label: 'Learn Investing', action: 'learn-investing' },
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hi! I\'m Mitra AI, your personal financial assistant. How can I help you today?',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { portfolioValue, totalPnL, paperTradingBalance, budgetCategories, positions } = useAppData();

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Portfolio related
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('stocks') || lowerMessage.includes('investment')) {
      return `Your current portfolio value is ₹${portfolioValue.toLocaleString('en-IN')}. You have ${positions.length} active positions with a total P&L of ₹${totalPnL.toLocaleString('en-IN')}. ${totalPnL >= 0 ? '🎉 Great job! Your investments are performing well.' : '💡 Consider reviewing your positions and diversifying your portfolio.'}`;
    }

    // Budget related
    if (lowerMessage.includes('budget') || lowerMessage.includes('spending') || lowerMessage.includes('expense')) {
      const totalAllocated = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
      const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
      const percentSpent = (totalSpent / totalAllocated) * 100;
      return `You've spent ₹${totalSpent.toLocaleString('en-IN')} out of your ₹${totalAllocated.toLocaleString('en-IN')} budget (${percentSpent.toFixed(1)}%). ${percentSpent > 80 ? '⚠️ You\'re close to your budget limit. Try to reduce discretionary spending.' : '✅ You\'re managing your budget well!'}`;
    }

    // Investment advice
    if (lowerMessage.includes('buy') || lowerMessage.includes('invest') || lowerMessage.includes('recommend')) {
      return '💡 As a beginner, I recommend:\n1. Start with blue-chip stocks (RELIANCE, TCS, HDFC)\n2. Diversify across sectors\n3. Invest regularly (SIP approach)\n4. Keep 20-30% as emergency cash\n5. Research before investing!';
    }

    // Risk related
    if (lowerMessage.includes('risk') || lowerMessage.includes('safe')) {
      return '🛡️ Risk Management Tips:\n1. Never invest more than you can afford to lose\n2. Diversify across 8-10 stocks\n3. Mix large-cap (70%) and mid-cap (30%) stocks\n4. Set stop-loss at 7-10% below buy price\n5. Review portfolio monthly';
    }

    // Savings related
    if (lowerMessage.includes('save') || lowerMessage.includes('saving') || lowerMessage.includes('goal')) {
      return '🎯 Smart Saving Strategy:\n1. Follow 50-30-20 rule (Needs-Wants-Savings)\n2. Automate your savings\n3. Set specific goals with deadlines\n4. Build emergency fund (6 months expenses)\n5. Invest surplus in mutual funds/stocks';
    }

    // Learning related
    if (lowerMessage.includes('learn') || lowerMessage.includes('course') || lowerMessage.includes('education')) {
      return '📚 Start Your Learning Journey:\n1. Understanding Stock Market Basics\n2. Fundamental Analysis for Beginners\n3. Technical Analysis Introduction\n4. Risk Management Strategies\n5. Tax Planning for Investors\n\nCheck the Learning Hub for detailed courses!';
    }

    // Default response
    return 'I can help you with:\n• Portfolio analysis and recommendations\n• Budget planning and expense tracking\n• Investment strategies for beginners\n• Risk management tips\n• Savings goals and financial planning\n• Stock market education\n\nWhat would you like to know more about?';
  };

  const handleQuickAction = (action: string) => {
    let message = '';
    switch (action) {
      case 'analyze-portfolio':
        message = 'Analyze my portfolio';
        break;
      case 'budget-tips':
        message = 'Give me budget optimization tips';
        break;
      case 'goal-planning':
        message = 'Help me plan my financial goals';
        break;
      case 'learn-investing':
        message = 'I want to learn about investing';
        break;
    }
    handleSendMessage(message);
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: getAIResponse(messageText),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-110 flex items-center justify-center z-50 group"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
          <div className="absolute bottom-20 right-0 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat with Mitra AI ✨
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium">Mitra AI</h3>
                <p className="text-xs text-purple-100">Your Financial Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 hover:bg-white/20 rounded-lg transition-colors flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-600 mb-2 font-medium">Quick Actions</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.action}
                  onClick={() => handleQuickAction(action.action)}
                  className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left group"
                >
                  <action.icon className="w-4 h-4 text-gray-600 group-hover:text-purple-600" />
                  <span className="text-xs text-gray-700 group-hover:text-purple-700">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}
                >
                  {message.type === 'ai' && (
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-3 h-3 text-purple-600" />
                      <span className="text-xs font-medium text-purple-600">Mitra AI</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${message.type === 'user' ? 'text-purple-200' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!input.trim()}
                className="px-4 py-2 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
