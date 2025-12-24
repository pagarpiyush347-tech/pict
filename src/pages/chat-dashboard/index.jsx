import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInputArea from './components/ChatInputArea';
import TypingIndicator from './components/TypingIndicator';
import SpendingInsightCard from './components/SpendingInsightCard';
import QuickActionSuggestion from './components/QuickActionSuggestion';
import VoiceInputIndicator from './components/VoiceInputIndicator';
import ConversationSidebar from './components/ConversationSidebar';
import { sendChatMessage, generateQuickActions } from '../../utils/openaiService';
import { Brain, Sparkles } from 'lucide-react';

export default function ChatDashboard() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI financial assistant. I can help you with budgeting, savings goals, investment advice, and analyzing your spending patterns. What would you like to know?",
      isUser: false,
      timestamp: new Date().toISOString()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [conversations, setConversations] = useState([
    {
      id: 1,
      title: 'Financial Overview',
      timestamp: 'Today'
    }
  ]);
  const [activeConversation, setActiveConversation] = useState(1);
  const [insights, setInsights] = useState([
    {
      type: 'increase',
      title: 'Spending Up 15%',
      description: 'Your spending increased by 15% this month compared to last month.'
    },
    {
      type: 'decrease',
      title: 'Savings Goal Progress',
      description: 'You\'re 25% ahead on your MacBook Pro savings goal!'
    },
    {
      type: 'warning',
      title: 'Budget Alert',
      description: 'You\'ve used 85% of your entertainment budget this month.'
    }
  ]);
  
  const messagesEndRef = useRef(null);
  const quickActions = generateQuickActions();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text,
      isUser: true,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    
    // Show typing indicator
    setIsTyping(true);
    
    try {
      // Get conversation history for context
      const conversationHistory = messages.map(msg => ({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.text
      }));
      
      // Call OpenAI API
      const response = await sendChatMessage(text, conversationHistory);
      
      // Add AI response
      const aiMessage = {
        id: messages.length + 2,
        text: response,
        isUser: false,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      // Fallback response if API fails
      const errorMessage = {
        id: messages.length + 2,
        text: "I'm here to help! I can assist you with budgeting tips, analyzing your spending, setting savings goals, and investment advice. What specific area would you like to explore?",
        isUser: false,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        handleSendMessage(transcript);
      };
      
      recognition.onerror = () => {
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognition.start();
    } else {
      alert('Speech recognition is not supported in your browser.');
      setIsListening(false);
    }
  };

  const handleNewConversation = () => {
    const newConv = {
      id: conversations.length + 1,
      title: 'New Conversation',
      timestamp: 'Just now'
    };
    setConversations(prev => [...prev, newConv]);
    setActiveConversation(newConv.id);
    setMessages([
      {
        id: 1,
        text: "Hi! I'm your AI financial assistant. How can I help you today?",
        isUser: false,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  const handleSelectConversation = (id) => {
    setActiveConversation(id);
    // In a real app, load messages for this conversation
  };

  const handleQuickAction = (suggestion) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white rounded-xl overflow-hidden shadow-lg">
      {/* Sidebar */}
      <ConversationSidebar
        conversations={conversations}
        activeConversation={activeConversation}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 border-b border-gray-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Brain className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">AI Financial Assistant</h1>
              <p className="text-gray-300 text-sm">Always here to help with your finances</p>
            </div>
          </div>
        </div>

        {/* Insights Section */}
        {insights.length > 0 && (
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900 font-medium">Smart Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {insights.map((insight, index) => (
                <SpendingInsightCard key={index} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.text}
              isUser={message.isUser}
            />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <QuickActionSuggestion
          suggestions={quickActions}
          onSelectSuggestion={handleQuickAction}
        />

        {/* Input Area */}
        <ChatInputArea
          onSendMessage={handleSendMessage}
          onVoiceInput={handleVoiceInput}
        />
      </div>

      {/* Voice Input Modal */}
      <VoiceInputIndicator isListening={isListening} />
    </div>
  );
}
