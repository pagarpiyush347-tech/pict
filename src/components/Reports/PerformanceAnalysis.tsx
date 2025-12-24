import { Target, Activity, Award, BarChart3 } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export function PerformanceAnalysis() {
  // Performance metrics
  const performanceMetrics = [
    { metric: 'ROI', score: 85, benchmark: 75 },
    { metric: 'Risk Management', score: 72, benchmark: 80 },
    { metric: 'Diversification', score: 90, benchmark: 85 },
    { metric: 'Consistency', score: 68, benchmark: 70 },
    { metric: 'Market Timing', score: 78, benchmark: 65 },
  ];

  // Quarterly performance
  const quarterlyPerformance = [
    { quarter: 'Q1 2024', returns: 6.5, benchmark: 5.2 },
    { quarter: 'Q2 2024', returns: 8.2, benchmark: 6.8 },
    { quarter: 'Q3 2024', returns: 4.8, benchmark: 5.5 },
    { quarter: 'Q4 2024', returns: 9.1, benchmark: 7.3 },
    { quarter: 'Q1 2025', returns: 7.6, benchmark: 6.9 },
  ];

  // Performance insights
  const insights = [
    {
      title: 'Strong Portfolio Growth',
      description: 'Your portfolio has outperformed the market benchmark by 12.3% over the past year.',
      type: 'positive',
      icon: TrendingUp
    },
    {
      title: 'Risk Exposure Alert',
      description: 'Current portfolio volatility is 18% higher than your risk tolerance level.',
      type: 'warning',
      icon: Activity
    },
    {
      title: 'Top Performer',
      description: 'NVDA has been your best investment with 24.5% returns in the last quarter.',
      type: 'positive',
      icon: Award
    },
    {
      title: 'Rebalancing Recommended',
      description: 'Consider rebalancing your portfolio to maintain optimal diversification.',
      type: 'info',
      icon: Target
    }
  ];

  const avgReturns = 7.24;
  const sharpeRatio = 1.42;
  const maxDrawdown = -8.5;
  const winRate = 72.5;

  return (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Average Returns */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Average Returns</p>
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{avgReturns}%</p>
          <p className="text-sm text-gray-500">Per quarter</p>
        </div>

        {/* Sharpe Ratio */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Sharpe Ratio</p>
            <Activity className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{sharpeRatio}</p>
          <p className="text-sm text-gray-500">Risk-adjusted return</p>
        </div>

        {/* Max Drawdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Max Drawdown</p>
            <Target className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl text-red-600 mb-1">{maxDrawdown}%</p>
          <p className="text-sm text-gray-500">Largest decline</p>
        </div>

        {/* Win Rate */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Win Rate</p>
            <Award className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{winRate}%</p>
          <p className="text-sm text-gray-500">Profitable trades</p>
        </div>
      </div>

      {/* Performance Radar Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Performance Scorecard</h3>
          <p className="text-sm text-gray-500">Your performance vs. market benchmark</p>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={performanceMetrics}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6b7280' }} />
            <Radar name="Your Score" dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.5} />
            <Radar name="Benchmark" dataKey="benchmark" stroke="#6b7280" fill="#6b7280" fillOpacity={0.25} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Quarterly Performance Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Quarterly Performance Comparison</h3>
          <p className="text-sm text-gray-500">Your returns vs. market benchmark</p>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={quarterlyPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} label={{ value: 'Returns (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${value}%`}
            />
            <Legend />
            <Bar dataKey="returns" fill="#10b981" name="Your Returns" radius={[8, 8, 0, 0]} />
            <Bar dataKey="benchmark" fill="#6b7280" name="Benchmark" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Performance Insights</h3>
          <p className="text-sm text-gray-500">AI-powered analysis of your investment performance</p>
        </div>

        <div className="space-y-4">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            const bgColor = 
              insight.type === 'positive' ? 'bg-emerald-50' :
              insight.type === 'warning' ? 'bg-yellow-50' :
              'bg-blue-50';
            const iconColor =
              insight.type === 'positive' ? 'text-emerald-600' :
              insight.type === 'warning' ? 'text-yellow-600' :
              'text-blue-600';
            const borderColor =
              insight.type === 'positive' ? 'border-emerald-200' :
              insight.type === 'warning' ? 'border-yellow-200' :
              'border-blue-200';

            return (
              <div key={index} className={`p-4 rounded-xl border ${bgColor} ${borderColor}`}>
                <div className="flex items-start gap-3">
                  <div className={`p-2 bg-white rounded-lg ${iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm text-gray-900 mb-1">{insight.title}</h4>
                    <p className="text-xs text-gray-600">{insight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Metrics Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Detailed Performance Metrics</h3>
          <p className="text-sm text-gray-500">Comprehensive analysis of key metrics</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm text-gray-700">Metric</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Your Score</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Benchmark</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Difference</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {performanceMetrics.map((metric, index) => {
                const difference = metric.score - metric.benchmark;
                const isAboveBenchmark = difference >= 0;

                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900">{metric.metric}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">{metric.score}</td>
                    <td className="py-3 px-4 text-sm text-gray-600 text-right">{metric.benchmark}</td>
                    <td className={`py-3 px-4 text-sm text-right ${isAboveBenchmark ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isAboveBenchmark ? '+' : ''}{difference}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        isAboveBenchmark ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {isAboveBenchmark ? 'Above' : 'Below'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}
