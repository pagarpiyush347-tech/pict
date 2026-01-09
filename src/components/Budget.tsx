import { useState } from 'react';
import { BudgetOverview } from './Budget/BudgetOverview';
import { BudgetSettings } from './Budget/BudgetSettings';
import { BudgetPlanner } from './Budget/BudgetPlanner';

export function Budget() {
  const [activeTab, setActiveTab] = useState<'overview' | 'planner' | 'settings'>('overview');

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
            onClick={() => setActiveTab('planner')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'planner'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Budget Planner (AI)
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && <BudgetOverview />}
      {activeTab === 'planner' && <BudgetPlanner />}
    </div>
  );
}