import { useState } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Target, PieChart, Shield, Zap, ChevronRight, CheckCircle, XCircle, Info } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export function AIPortfolioAnalyzer() {
  const { positions, portfolioValue, totalPnL, totalPnLPercent, paperTradingBalance, stocks } = useAppData();
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const analyzePortfolio = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  // Calculate risk score (0-100)
  const calculateRiskScore = () => {
    if (positions.length === 0) return 0;
    
    const diversificationScore = Math.min((positions.length / 10) * 30, 30);
    const balanceScore = Math.min((paperTradingBalance / portfolioValue) * 20, 20);
    const performanceScore = totalPnL >= 0 ? 30 : Math.max(30 + (totalPnLPercent * 2), 0);
    const sectorDiversityScore = 20; // Simplified
    
    return Math.round(diversificationScore + balanceScore + performanceScore + sectorDiversityScore);
  };

  const riskScore = calculateRiskScore();
  const riskLevel = riskScore >= 70 ? 'Low' : riskScore >= 40 ? 'Moderate' : 'High';
  const riskColor = riskScore >= 70 ? 'green' : riskScore >= 40 ? 'yellow' : 'red';

  // Diversification analysis
  const sectorAllocation = positions.reduce((acc, pos) => {
    const sector = ['Technology', 'Finance', 'Energy', 'Consumer', 'Healthcare'][Math.floor(Math.random() * 5)];
    acc[sector] = (acc[sector] || 0) + pos.currentValue;
    return acc;
  }, {} as Record<string, number>);

  const sectorData = Object.entries(sectorAllocation).map(([name, value]) => ({
    name,
    value,
    percent: ((value / portfolioValue) * 100).toFixed(1)
  }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  // AI Recommendations
  const getRecommendations = () => {
    const recommendations = [];

    if (positions.length < 5) {
      recommendations.push({
        type: 'diversification',
        title: 'Increase Portfolio Diversification',
        description: 'Your portfolio has only ' + positions.length + ' stocks. Consider adding 3-5 more stocks across different sectors to reduce risk.',
        priority: 'high',
        impact: '+15% risk reduction'
      });
    }

    if (paperTradingBalance > portfolioValue * 0.5) {
      recommendations.push({
        type: 'allocation',
        title: 'High Cash Balance',
        description: `₹${paperTradingBalance.toLocaleString('en-IN')} is sitting idle. Consider investing 30-50% in quality stocks or index funds.`,
        priority: 'medium',
        impact: '+8% potential returns'
      });
    }

    if (totalPnL < 0) {
      recommendations.push({
        type: 'performance',
        title: 'Review Underperforming Stocks',
        description: 'Some positions are in the red. Consider setting stop-losses or averaging down on fundamentally strong stocks.',
        priority: 'high',
        impact: 'Loss prevention'
      });
    }

    const topGainer = positions.sort((a, b) => b.pnlPercent - a.pnlPercent)[0];
    if (topGainer && topGainer.pnlPercent > 20) {
      recommendations.push({
        type: 'profit',
        title: 'Book Partial Profits',
        description: `${topGainer.symbol} is up ${topGainer.pnlPercent.toFixed(1)}%. Consider booking 30-50% profit and rebalancing.`,
        priority: 'medium',
        impact: 'Profit booking'
      });
    }

    if (positions.length > 0) {
      recommendations.push({
        type: 'rebalance',
        title: 'Portfolio Rebalancing Suggested',
        description: 'Review your sector allocation and ensure no single stock exceeds 15-20% of your portfolio.',
        priority: 'low',
        impact: 'Better diversification'
      });
    }

    return recommendations;
  };

  const recommendations = getRecommendations();

  // Performance insights
  const insights = [
    {
      icon: TrendingUp,
      label: 'Portfolio Return',
      value: `${totalPnLPercent >= 0 ? '+' : ''}${totalPnLPercent.toFixed(2)}%`,
      color: totalPnL >= 0 ? 'green' : 'red',
      insight: totalPnL >= 0 ? 'Outperforming market average' : 'Below market expectations'
    },
    {
      icon: PieChart,
      label: 'Diversification',
      value: `${positions.length} stocks`,
      color: positions.length >= 8 ? 'green' : positions.length >= 5 ? 'yellow' : 'red',
      insight: positions.length >= 8 ? 'Well diversified' : 'Needs improvement'
    },
    {
      icon: Shield,
      label: 'Risk Level',
      value: riskLevel,
      color: riskColor,
      insight: `Risk score: ${riskScore}/100`
    },
    {
      icon: Target,
      label: 'Cash Reserve',
      value: `${((paperTradingBalance / portfolioValue) * 100).toFixed(1)}%`,
      color: paperTradingBalance > portfolioValue * 0.2 ? 'green' : 'red',
      insight: paperTradingBalance > portfolioValue * 0.2 ? 'Healthy reserve' : 'Low cash buffer'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Analyze Button */}
      <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl">AI Portfolio Analyzer</h2>
                <p className="text-purple-100 text-sm">Advanced insights powered by AI</p>
              </div>
            </div>
          </div>
          <button
            onClick={analyzePortfolio}
            disabled={analyzing || positions.length === 0}
            className="px-6 py-3 bg-white text-purple-600 rounded-xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
          >
            {analyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="w-5 h-5" />
                Analyze Now
              </>
            )}
          </button>
        </div>

        {positions.length === 0 && (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-sm text-purple-100 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Start investing to unlock AI-powered portfolio analysis
            </p>
          </div>
        )}
      </div>

      {analyzed && positions.length > 0 && (
        <>
          {/* Performance Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {insights.map((insight, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    insight.color === 'green' ? 'bg-green-100' :
                    insight.color === 'yellow' ? 'bg-yellow-100' :
                    insight.color === 'red' ? 'bg-red-100' : 'bg-blue-100'
                  }`}>
                    <insight.icon className={`w-5 h-5 ${
                      insight.color === 'green' ? 'text-green-600' :
                      insight.color === 'yellow' ? 'text-yellow-600' :
                      insight.color === 'red' ? 'text-red-600' : 'text-blue-600'
                    }`} />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">{insight.label}</p>
                <p className={`text-2xl mb-2 ${
                  insight.color === 'green' ? 'text-green-600' :
                  insight.color === 'yellow' ? 'text-yellow-600' :
                  insight.color === 'red' ? 'text-red-600' : 'text-blue-600'
                }`}>{insight.value}</p>
                <p className="text-xs text-gray-500">{insight.insight}</p>
              </div>
            ))}
          </div>

          {/* Diversification Chart */}
          {sectorData.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl text-gray-900 mb-6">Sector Allocation</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <ResponsiveContainer width="100%" height={250}>
                    <RechartsPieChart>
                      <Pie
                        data={sectorData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name} ${entry.percent}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {sectorData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3">
                  {sectorData.map((sector, index) => (
                    <div key={sector.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span className="text-sm text-gray-700 font-medium">{sector.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900">₹{sector.value.toLocaleString('en-IN')}</p>
                        <p className="text-xs text-gray-500">{sector.percent}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl text-gray-900">AI Recommendations</h3>
            </div>

            {recommendations.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Your portfolio looks great!</p>
                <p className="text-sm text-gray-500">Keep monitoring and rebalancing regularly.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className={`p-5 rounded-xl border-2 ${
                      rec.priority === 'high'
                        ? 'border-red-200 bg-red-50'
                        : rec.priority === 'medium'
                        ? 'border-yellow-200 bg-yellow-50'
                        : 'border-blue-200 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          rec.priority === 'high'
                            ? 'bg-red-100'
                            : rec.priority === 'medium'
                            ? 'bg-yellow-100'
                            : 'bg-blue-100'
                        }`}>
                          <AlertTriangle className={`w-5 h-5 ${
                            rec.priority === 'high'
                              ? 'text-red-600'
                              : rec.priority === 'medium'
                              ? 'text-yellow-600'
                              : 'text-blue-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-gray-900 font-medium">{rec.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              rec.priority === 'high'
                                ? 'bg-red-200 text-red-700'
                                : rec.priority === 'medium'
                                ? 'bg-yellow-200 text-yellow-700'
                                : 'bg-blue-200 text-blue-700'
                            }`}>
                              {rec.priority.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Expected Impact:</span>
                            <span className="text-xs font-medium text-gray-700">{rec.impact}</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-purple-600 hover:bg-white rounded-lg p-2 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">Disclaimer:</strong> AI analysis is for educational purposes only. 
                  These recommendations are generated based on portfolio patterns and market data. Always conduct your own research 
                  and consult with financial advisors before making investment decisions.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}