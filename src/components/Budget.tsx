import { useState } from 'react';
import { BudgetOverview } from './Budget/BudgetOverview';
import { ExpenseTracking } from './Budget/ExpenseTracking';
import { BudgetSettings } from './Budget/BudgetSettings';
import { AIBudgetAssistant } from './AIBudgetAssistant';

export function Budget() {
  const [activeTab, setActiveTab] = useState<'overview' | 'tracking' | 'settings' | 'ai-assistant'>('overview');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Budget & Expenses</h1>
          <p className="text-gray-500">Manage your monthly budget and track expenses</p>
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
            Budget Overview
          </button>
          <button
            onClick={() => setActiveTab('tracking')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'tracking'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Expense Tracking
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'settings'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Budget Settings
          </button>
          <button
            onClick={() => setActiveTab('ai-assistant')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'ai-assistant'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            AI Budget Assistant
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && <BudgetOverview />}
      {activeTab === 'tracking' && <ExpenseTracking />}
      {activeTab === 'settings' && <BudgetSettings />}
      {activeTab === 'ai-assistant' && <AIBudgetAssistant />}
    </div>
  );
}