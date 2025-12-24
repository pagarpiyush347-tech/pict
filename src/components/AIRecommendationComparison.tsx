import { useState } from 'react';
import { Sparkles, TrendingUp, TrendingDown, Target, Award, AlertCircle, CheckCircle, XCircle, Zap, Brain, ArrowRight, ChevronRight, Star, Flame, Shield, BarChart3, PieChart, Activity, DollarSign, Percent, ArrowUpRight, ArrowDownRight, Eye, ThumbsUp, ThumbsDown, Clock, Calendar, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, LineChart, Line, Cell } from 'recharts';

export function AIRecommendationComparison() {
  const [selectedView, setSelectedView] = useState<'overview' | 'detailed' | 'performance'>('overview');

  // AI Recommended Portfolio
  const aiRecommended = {
    stocks: 50,
    bonds: 25,
    mutualFunds: 15,
    gold: 7,
    cash: 3
  };

  // Your Current Portfolio
  const currentPortfolio = {
    stocks: 59.3,
    bonds: 10.9,
    mutualFunds: 22.8,
    gold: 7.0,
    cash: 0
  };

  // Comparison data for charts
  const comparisonData = [
    { category: 'Stocks', ai: 50, current: 59.3, optimal: 50, deviation: 9.3 },
    { category: 'Bonds', ai: 25, current: 10.9, optimal: 25, deviation: -14.1 },
    { category: 'Mutual Funds', ai: 15, current: 22.8, optimal: 15, deviation: 7.8 },
    { category: 'Gold', ai: 7, current: 7.0, optimal: 7, deviation: 0 },
    { category: 'Cash', ai: 3, current: 0, optimal: 3, deviation: -3 },
  ];

  // Radar comparison
  const radarData = [
    { metric: 'Growth Potential', ai: 85, current: 78 },
    { metric: 'Risk Level', ai: 65, current: 72 },
    { metric: 'Stability', ai: 75, current: 68 },
    { metric: 'Liquidity', ai: 70, current: 65 },
    { metric: 'Diversification', ai: 90, current: 75 },
  ];

  // Individual stock recommendations
  const stockRecommendations = [
    {
      symbol: 'RELIANCE',
      aiAction: 'Hold',
      currentPosition: 'Overweight',
      aiAllocation: 12,
      currentAllocation: 15.2,
      aiReason: 'Strong fundamentals, fair valuation',
      performance: 12.3,
      suggestion: 'Book partial profits, reduce by 3%',
      status: 'caution',
      confidence: 85
    },
    {
      symbol: 'TCS',
      aiAction: 'Buy',
      currentPosition: 'Optimal',
      aiAllocation: 10,
      currentAllocation: 10.5,
      aiReason: 'IT sector growth, strong order book',
      performance: 8.7,
      suggestion: 'Maintain current position',
      status: 'success',
      confidence: 92
    },
    {
      symbol: 'HDFC Bank',
      aiAction: 'Buy More',
      currentPosition: 'Underweight',
      aiAllocation: 15,
      currentAllocation: 8.3,
      aiReason: 'Banking sector recovery, NPA reduction',
      performance: 4.1,
      suggestion: 'Increase allocation by 7%',
      status: 'opportunity',
      confidence: 88
    },
    {
      symbol: 'ITC',
      aiAction: 'Sell',
      currentPosition: 'Overweight',
      aiAllocation: 0,
      currentAllocation: 4.2,
      aiReason: 'Low growth, better alternatives available',
      performance: -1.5,
      suggestion: 'Exit position, use for tax harvesting',
      status: 'warning',
      confidence: 78
    },
    {
      symbol: 'NVDA',
      aiAction: 'Hold',
      currentPosition: 'Optimal',
      aiAllocation: 8,
      currentAllocation: 8.5,
      aiReason: 'AI boom beneficiary, high volatility',
      performance: 24.5,
      suggestion: 'Book partial profits at highs',
      status: 'success',
      confidence: 90
    },
  ];

  // Sector recommendations
  const sectorRecommendations = [
    {
      sector: 'Technology',
      aiWeight: 35,
      currentWeight: 42,
      aiReason: 'Strong growth but overvalued',
      action: 'Reduce by 7%',
      status: 'caution',
      potentialImpact: 'Medium'
    },
    {
      sector: 'Banking & Finance',
      aiWeight: 30,
      currentWeight: 18,
      aiReason: 'Undervalued, credit growth acceleration',
      action: 'Increase by 12%',
      status: 'opportunity',
      potentialImpact: 'High'
    },
    {
      sector: 'Energy',
      aiWeight: 15,
      currentWeight: 15,
      aiReason: 'Balanced allocation, stable outlook',
      action: 'Maintain',
      status: 'success',
      potentialImpact: 'Low'
    },
    {
      sector: 'Healthcare',
      aiWeight: 12,
      currentWeight: 8,
      aiReason: 'Defensive play, aging demographics',
      action: 'Increase by 4%',
      status: 'opportunity',
      potentialImpact: 'Medium'
    },
    {
      sector: 'Consumer Goods',
      aiWeight: 8,
      currentWeight: 17,
      aiReason: 'Overweight, slow growth expected',
      action: 'Reduce by 9%',
      status: 'warning',
      potentialImpact: 'Medium'
    },
  ];

  // Bond recommendations
  const bondRecommendations = [
    {
      type: 'Government Bonds',
      aiAllocation: 15,
      currentAllocation: 8,
      reason: 'Stable returns, low risk',
      action: 'Add ₹7,000',
      status: 'opportunity'
    },
    {
      type: 'Corporate Bonds',
      aiAllocation: 7,
      currentAllocation: 2.9,
      reason: 'Higher yields, moderate risk',
      action: 'Add ₹4,100',
      status: 'opportunity'
    },
    {
      type: 'Tax-free Bonds',
      aiAllocation: 3,
      currentAllocation: 0,
      reason: 'Tax efficiency for high income',
      action: 'Add ₹3,000',
      status: 'opportunity'
    },
  ];

  // Performance impact projection
  const performanceProjection = {
    currentTrajectory: {
      oneYear: 8.5,
      threeYear: 24.2,
      fiveYear: 52.8,
      expectedReturn: 8.5,
      risk: 'Medium-High'
    },
    withAIRecommendations: {
      oneYear: 11.2,
      threeYear: 32.8,
      fiveYear: 68.5,
      expectedReturn: 11.2,
      risk: 'Medium'
    },
    improvement: {
      oneYear: 2.7,
      threeYear: 8.6,
      fiveYear: 15.7,
      returnBoost: 2.7,
      riskReduction: '15%'
    }
  };

  // Implementation priority
  const implementationPriority = [
    {
      priority: 1,
      action: 'Increase bond allocation to 25%',
      impact: 'High',
      urgency: 'Immediate',
      effort: 'Medium',
      expectedBenefit: 'Risk reduction, stable income',
      steps: ['Review government bonds', 'Allocate ₹14,100 to bonds', 'Set up SIP for consistency']
    },
    {
      priority: 2,
      action: 'Increase banking sector by 12%',
      impact: 'High',
      urgency: 'This week',
      effort: 'Low',
      expectedBenefit: 'Sector diversification, growth opportunity',
      steps: ['Research HDFC, ICICI, SBI', 'Buy ₹12,000 in banking stocks', 'Monitor quarterly results']
    },
    {
      priority: 3,
      action: 'Exit ITC position (₹7,880)',
      impact: 'Medium',
      urgency: 'This month',
      effort: 'Low',
      expectedBenefit: 'Tax loss harvesting, capital reallocation',
      steps: ['Book loss for tax offset', 'Save ₹236 in taxes', 'Reinvest in better stocks']
    },
    {
      priority: 4,
      action: 'Reduce tech sector from 42% to 35%',
      impact: 'Medium',
      urgency: 'This month',
      effort: 'Medium',
      expectedBenefit: 'Risk management, rebalancing',
      steps: ['Book profits in NVDA', 'Reduce by ₹7,000', 'Lock in 24.5% gains']
    },
  ];

  // AI confidence metrics
  const aiMetrics = {
    overallConfidence: 87,
    dataQuality: 92,
    marketConditions: 78,
    modelAccuracy: 85,
    riskAssessment: 88
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'opportunity': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'caution': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'warning': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'opportunity': return <Zap className="w-5 h-5 text-blue-600" />;
      case 'caution': return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'warning': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -ml-32 -mb-32"></div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl mb-1">AI Portfolio Advisor</h2>
                  <p className="text-purple-100">Real-time comparison of AI recommendations vs. your current portfolio</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <p className="text-xs text-purple-100 mb-1">AI Confidence Score</p>
                <p className="text-2xl">{aiMetrics.overallConfidence}%</p>
                <div className="flex items-center gap-1 mt-2">
                  <div className="flex-1 bg-white/20 rounded-full h-1">
                    <div className="bg-white h-1 rounded-full" style={{ width: `${aiMetrics.overallConfidence}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-5 h-5 text-purple-200" />
                <p className="text-sm text-purple-100">Data Quality</p>
              </div>
              <p className="text-2xl">{aiMetrics.dataQuality}%</p>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-200" />
                <p className="text-sm text-blue-100">Market Conditions</p>
              </div>
              <p className="text-2xl">{aiMetrics.marketConditions}%</p>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-indigo-200" />
                <p className="text-sm text-indigo-100">Model Accuracy</p>
              </div>
              <p className="text-2xl">{aiMetrics.modelAccuracy}%</p>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-pink-200" />
                <p className="text-sm text-pink-100">Risk Assessment</p>
              </div>
              <p className="text-2xl">{aiMetrics.riskAssessment}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setSelectedView('overview')}
          className={`px-4 py-3 border-b-2 transition-colors flex items-center gap-2 ${
            selectedView === 'overview'
              ? 'border-purple-600 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <PieChart className="w-4 h-4" />
          Overview
        </button>
        <button
          onClick={() => setSelectedView('detailed')}
          className={`px-4 py-3 border-b-2 transition-colors flex items-center gap-2 ${
            selectedView === 'detailed'
              ? 'border-purple-600 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Detailed Analysis
        </button>
        <button
          onClick={() => setSelectedView('performance')}
          className={`px-4 py-3 border-b-2 transition-colors flex items-center gap-2 ${
            selectedView === 'performance'
              ? 'border-purple-600 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Performance Impact
        </button>
      </div>

      {/* Overview Tab */}
      {selectedView === 'overview' && (
        <div className="space-y-6">
          {/* Allocation Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart Comparison */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-6">Asset Allocation Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="ai" fill="#8b5cf6" name="AI Recommended" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="current" fill="#3b82f6" name="Your Current" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Comparison */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-gray-900 mb-6">Portfolio Quality Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6b7280' }} />
                  <Radar name="AI Recommended" dataKey="ai" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                  <Radar name="Your Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Deviation Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-6">Allocation Deviations</h3>
            <div className="space-y-4">
              {comparisonData.map((item, idx) => {
                const isOverweight = item.deviation > 0;
                const isOptimal = Math.abs(item.deviation) < 1;
                return (
                  <div key={idx} className={`p-4 rounded-lg border ${
                    isOptimal ? 'bg-emerald-50 border-emerald-200' : 
                    isOverweight ? 'bg-orange-50 border-orange-200' : 
                    'bg-blue-50 border-blue-200'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {isOptimal ? (
                          <CheckCircle className="w-6 h-6 text-emerald-600" />
                        ) : isOverweight ? (
                          <AlertCircle className="w-6 h-6 text-orange-600" />
                        ) : (
                          <Zap className="w-6 h-6 text-blue-600" />
                        )}
                        <div>
                          <h4 className="text-gray-900">{item.category}</h4>
                          <p className="text-sm text-gray-600">
                            AI: {item.ai}% | Current: {item.current}%
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg ${
                          isOptimal ? 'text-emerald-600' : 
                          isOverweight ? 'text-orange-600' : 
                          'text-blue-600'
                        }`}>
                          {isOverweight ? '+' : ''}{item.deviation.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500">
                          {isOptimal ? 'Optimal' : isOverweight ? 'Overweight' : 'Underweight'}
                        </p>
                      </div>
                    </div>
                    {!isOptimal && (
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4" />
                        <span className={isOverweight ? 'text-orange-700' : 'text-blue-700'}>
                          {isOverweight 
                            ? `Reduce by ${Math.abs(item.deviation).toFixed(1)}% (≈₹${((Math.abs(item.deviation) / 100) * 100000).toFixed(0)})` 
                            : `Increase by ${Math.abs(item.deviation).toFixed(1)}% (≈₹${((Math.abs(item.deviation) / 100) * 100000).toFixed(0)})`
                          }
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <ThumbsUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-gray-900">Following AI: 3 of 5</h4>
                  <p className="text-sm text-gray-600">60% alignment with recommendations</p>
                </div>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }} />
              </div>
              <p className="text-xs text-gray-600">Improve alignment to boost expected returns by 2.7%</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-600 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-gray-900">Potential Improvement</h4>
                  <p className="text-sm text-gray-600">By following AI recommendations</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Expected Return</p>
                  <p className="text-2xl text-purple-600">+2.7%</p>
                </div>
                <div className="h-8 w-px bg-gray-300"></div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Risk Reduction</p>
                  <p className="text-2xl text-emerald-600">-15%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Analysis Tab */}
      {selectedView === 'detailed' && (
        <div className="space-y-6">
          {/* Stock-by-Stock Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Stock-by-Stock Analysis</h3>
            </div>
            <div className="space-y-4">
              {stockRecommendations.map((stock, idx) => (
                <div key={idx} className={`p-5 rounded-xl border-2 hover:shadow-lg transition-all ${getStatusColor(stock.status)}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      {getStatusIcon(stock.status)}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg text-gray-900">{stock.symbol}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs ${
                            stock.aiAction === 'Buy' || stock.aiAction === 'Buy More' ? 'bg-emerald-100 text-emerald-700' :
                            stock.aiAction === 'Sell' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            AI: {stock.aiAction}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                            {stock.currentPosition}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{stock.aiReason}</p>
                        <div className="grid grid-cols-3 gap-4 mb-3">
                          <div>
                            <p className="text-xs text-gray-500">AI Recommended</p>
                            <p className="text-sm text-gray-900">{stock.aiAllocation}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Your Current</p>
                            <p className="text-sm text-gray-900">{stock.currentAllocation}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Performance</p>
                            <p className={`text-sm ${stock.performance > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                              {stock.performance > 0 ? '+' : ''}{stock.performance}%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="px-3 py-1 bg-white rounded-lg border border-gray-200 mb-2">
                        <p className="text-xs text-gray-500">Confidence</p>
                        <p className="text-lg text-gray-900">{stock.confidence}%</p>
                      </div>
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-purple-600 h-1.5 rounded-full" 
                          style={{ width: `${stock.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-3 rounded-lg ${
                    stock.status === 'success' ? 'bg-emerald-100' :
                    stock.status === 'opportunity' ? 'bg-blue-100' :
                    stock.status === 'caution' ? 'bg-yellow-100' :
                    'bg-red-100'
                  }`}>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-sm font-medium">{stock.suggestion}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sector Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Sector Allocation Recommendations</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {sectorRecommendations.map((sector, idx) => (
                <div key={idx} className={`p-5 rounded-xl border ${getStatusColor(sector.status)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-gray-900 mb-1">{sector.sector}</h4>
                      <p className="text-sm text-gray-600 mb-2">{sector.aiReason}</p>
                    </div>
                    {getStatusIcon(sector.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-500">AI Weight</p>
                      <p className="text-lg text-gray-900">{sector.aiWeight}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Current</p>
                      <p className="text-lg text-gray-900">{sector.currentWeight}%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-sm text-gray-900">{sector.action}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      sector.potentialImpact === 'High' ? 'bg-red-100 text-red-700' :
                      sector.potentialImpact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {sector.potentialImpact} Impact
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bond Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Bond Allocation Recommendations</h3>
            </div>
            <div className="space-y-4">
              {bondRecommendations.map((bond, idx) => (
                <div key={idx} className={`p-5 rounded-xl border ${getStatusColor(bond.status)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-gray-900">{bond.type}</h4>
                        <Zap className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{bond.reason}</p>
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-xs text-gray-500">AI Recommended</p>
                          <p className="text-sm text-gray-900">{bond.aiAllocation}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Current</p>
                          <p className="text-sm text-gray-900">{bond.currentAllocation}%</p>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-blue-600">
                            <ArrowRight className="w-4 h-4" />
                            <span className="text-sm font-medium">{bond.action}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Performance Impact Tab */}
      {selectedView === 'performance' && (
        <div className="space-y-6">
          {/* Performance Projection */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-gray-600" />
                <h4 className="text-gray-900">Current Trajectory</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">1 Year Expected</p>
                  <p className="text-2xl text-gray-900">+{performanceProjection.currentTrajectory.oneYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">3 Year Expected</p>
                  <p className="text-2xl text-gray-900">+{performanceProjection.currentTrajectory.threeYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">5 Year Expected</p>
                  <p className="text-2xl text-gray-900">+{performanceProjection.currentTrajectory.fiveYear}%</p>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Risk Level</p>
                  <p className="text-sm text-orange-600">{performanceProjection.currentTrajectory.risk}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h4 className="text-gray-900">With AI Recommendations</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">1 Year Expected</p>
                  <p className="text-2xl text-purple-600">+{performanceProjection.withAIRecommendations.oneYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">3 Year Expected</p>
                  <p className="text-2xl text-purple-600">+{performanceProjection.withAIRecommendations.threeYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">5 Year Expected</p>
                  <p className="text-2xl text-purple-600">+{performanceProjection.withAIRecommendations.fiveYear}%</p>
                </div>
                <div className="pt-3 border-t border-purple-200">
                  <p className="text-xs text-gray-500 mb-1">Risk Level</p>
                  <p className="text-sm text-emerald-600">{performanceProjection.withAIRecommendations.risk}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <h4 className="text-gray-900">Improvement</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">1 Year Boost</p>
                  <p className="text-2xl text-emerald-600">+{performanceProjection.improvement.oneYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">3 Year Boost</p>
                  <p className="text-2xl text-emerald-600">+{performanceProjection.improvement.threeYear}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">5 Year Boost</p>
                  <p className="text-2xl text-emerald-600">+{performanceProjection.improvement.fiveYear}%</p>
                </div>
                <div className="pt-3 border-t border-emerald-200">
                  <p className="text-xs text-gray-500 mb-1">Risk Reduction</p>
                  <p className="text-sm text-emerald-600">{performanceProjection.improvement.riskReduction}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Implementation Priority */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="w-5 h-5 text-orange-600" />
              <h3 className="text-gray-900">Implementation Priority Roadmap</h3>
            </div>
            <div className="space-y-4">
              {implementationPriority.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white">
                        {item.priority}
                      </div>
                    </div>
                    <div className="flex-1 bg-gray-50 rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-gray-900 mb-2">{item.action}</h4>
                          <div className="flex items-center gap-3 mb-3">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              item.impact === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {item.impact} Impact
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              item.urgency === 'Immediate' ? 'bg-red-100 text-red-700' : 
                              item.urgency === 'This week' ? 'bg-orange-100 text-orange-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {item.urgency}
                            </span>
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                              {item.effort} Effort
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{item.expectedBenefit}</p>
                        </div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <p className="text-xs text-gray-500 mb-2">Action Steps:</p>
                        <ol className="space-y-2">
                          {item.steps.map((step, stepIdx) => (
                            <li key={stepIdx} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="text-purple-600 flex-shrink-0">{stepIdx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                  {idx < implementationPriority.length - 1 && (
                    <div className="ml-5 h-6 w-0.5 bg-gradient-to-b from-purple-600 to-blue-600"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Value Projection */}
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl p-8 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl mb-2">Projected Portfolio Value in 5 Years</h3>
                <p className="text-emerald-100 mb-6">Based on current investment of ₹1,00,000</p>
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-emerald-100 text-sm mb-1">Current Path</p>
                    <p className="text-3xl mb-1">₹1,52,800</p>
                    <p className="text-sm text-emerald-100">+52.8% growth</p>
                  </div>
                  <div>
                    <p className="text-emerald-100 text-sm mb-1">With AI Recommendations</p>
                    <p className="text-3xl mb-1">₹1,68,500</p>
                    <p className="text-sm text-emerald-100">+68.5% growth</p>
                  </div>
                  <div>
                    <p className="text-emerald-100 text-sm mb-1">Additional Gains</p>
                    <p className="text-3xl mb-1">+₹15,700</p>
                    <p className="text-sm text-emerald-100">15.7% more wealth</p>
                  </div>
                </div>
              </div>
              <Award className="w-16 h-16 text-white opacity-50" />
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-gray-900 mb-1">Ready to optimize your portfolio?</h4>
            <p className="text-sm text-gray-600">Follow AI recommendations to improve returns by 2.7% annually</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2 shadow-lg">
            <Sparkles className="w-5 h-5" />
            Apply Recommendations
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
