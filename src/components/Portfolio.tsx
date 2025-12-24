import { useState } from 'react';
import { PortfolioOverview } from './Portfolio/PortfolioOverview';
import { PortfolioDiversification } from './Portfolio/PortfolioDiversification';
import { AIPortfolioAnalyzer } from './AIPortfolioAnalyzer';
import { StockTrading } from './StockTrading';

export function Portfolio() {
  const [activeTab, setActiveTab] = useState<'overview' | 'diversification' | 'trading' | 'ai-advisor'>('overview');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Portfolio Management</h1>
          <p className="text-gray-500">Track, trade, and get AI-powered recommendations for your portfolio</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Portfolio Overview
          </button>
          <button
            onClick={() => setActiveTab('diversification')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'diversification'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Portfolio Diversification
          </button>
          <button
            onClick={() => setActiveTab('ai-advisor')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'ai-advisor'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            AI Portfolio Advisor
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && <PortfolioOverview />}
      {activeTab === 'diversification' && <PortfolioDiversification />}
      {activeTab === 'ai-advisor' && <AIPortfolioAnalyzer />}
    </div>
  );
}