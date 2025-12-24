import { TrendingUp, TrendingDown, AlertCircle, Target, Shield, PieChart, BarChart3, Award, Activity } from 'lucide-react';
import { PieChart as RechartsPC, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function PortfolioDiversification() {
  const diversificationScore = 78;

  const riskMetrics = {
    volatility: 'Medium',
    sharpeRatio: 1.45,
    beta: 0.92,
    maxDrawdown: -12.5
  };

  // Correlation Coefficients Matrix between assets
  const correlationMatrix = [
    { asset1: 'Equity Stocks', asset2: 'Mutual Funds', correlation: 0.68, interpretation: 'Moderate Positive' },
    { asset1: 'Equity Stocks', asset2: 'Bonds', correlation: -0.15, interpretation: 'Low Negative' },
    { asset1: 'Equity Stocks', asset2: 'Fixed Deposits', correlation: 0.05, interpretation: 'Near Zero' },
    { asset1: 'Equity Stocks', asset2: 'Gold', correlation: -0.22, interpretation: 'Low Negative' },
    { asset1: 'Mutual Funds', asset2: 'Bonds', correlation: 0.12, interpretation: 'Low Positive' },
    { asset1: 'Mutual Funds', asset2: 'Fixed Deposits', correlation: 0.08, interpretation: 'Near Zero' },
    { asset1: 'Mutual Funds', asset2: 'Gold', correlation: -0.18, interpretation: 'Low Negative' },
    { asset1: 'Bonds', asset2: 'Fixed Deposits', correlation: 0.42, interpretation: 'Moderate Positive' },
    { asset1: 'Bonds', asset2: 'Gold', correlation: 0.15, interpretation: 'Low Positive' },
    { asset1: 'Fixed Deposits', asset2: 'Gold', correlation: 0.03, interpretation: 'Near Zero' },
  ];

  // Average correlation score for diversification health
  const avgCorrelation = correlationMatrix.reduce((sum, item) => sum + Math.abs(item.correlation), 0) / correlationMatrix.length;
  const correlationScore = Math.round((1 - avgCorrelation) * 100); // Lower correlation = better diversification

  // Allocation vs Recommended
  const allocationComparison = [
    { category: 'Equity', current: 45, recommended: 40, color: '#93c5fd' },
    { category: 'Mutual Funds', current: 28, recommended: 30, color: '#86efac' },
    { category: 'Bonds', current: 20, recommended: 20, color: '#c4b5fd' },
    { category: 'Fixed Deposits', current: 7, recommended: 10, color: '#fcd34d' },
  ];

  // Sector Diversification
  const sectorAllocation = [
    { sector: 'Technology', value: 28, color: '#60a5fa' },
    { sector: 'Banking', value: 22, color: '#34d399' },
    { sector: 'Healthcare', value: 15, color: '#a78bfa' },
    { sector: 'FMCG', value: 12, color: '#fbbf24' },
    { sector: 'Energy', value: 10, color: '#f87171' },
    { sector: 'Others', value: 13, color: '#94a3b8' },
  ];

  // Risk-Return Analysis
  const riskReturnData = [
    { name: 'Risk Management', value: 85 },
    { name: 'Returns', value: 72 },
    { name: 'Diversification', value: 78 },
    { name: 'Liquidity', value: 68 },
    { name: 'Tax Efficiency', value: 75 },
  ];

  const holdings = [
    {
      category: 'Equity',
      allocation: 45,
      recommended: 40,
      status: 'overweight',
      risk: 'High',
      avgReturn: '+18.5%',
      color: '#93c5fd',
      holdings: [
        { name: 'RELIANCE', value: 450000, percent: 5.2, return: '+12.3%', risk: 'High' },
        { name: 'TCS', value: 380000, percent: 4.4, return: '+15.8%', risk: 'Medium' },
        { name: 'HDFC Bank', value: 420000, percent: 4.9, return: '+10.2%', risk: 'Medium' },
        { name: 'Infosys', value: 290000, percent: 3.4, return: '+22.1%', risk: 'High' },
        { name: 'ICICI Bank', value: 310000, percent: 3.6, return: '+14.7%', risk: 'Medium' },
      ]
    },
    {
      category: 'Mutual Funds',
      allocation: 28,
      recommended: 30,
      status: 'underweight',
      risk: 'Medium',
      avgReturn: '+14.2%',
      color: '#86efac',
      holdings: [
        { name: 'Axis Bluechip Fund', value: 850000, percent: 9.9, return: '+16.5%', risk: 'Medium' },
        { name: 'HDFC Mid Cap Fund', value: 620000, percent: 7.2, return: '+18.9%', risk: 'High' },
        { name: 'SBI Small Cap Fund', value: 380000, percent: 4.4, return: '+24.3%', risk: 'Very High' },
        { name: 'ICICI Prudential Balanced', value: 540000, percent: 6.3, return: '+12.1%', risk: 'Low' },
      ]
    },
    {
      category: 'Bonds',
      allocation: 20,
      recommended: 20,
      status: 'balanced',
      risk: 'Low',
      avgReturn: '+7.8%',
      color: '#c4b5fd',
      holdings: [
        { name: 'Government Bonds', value: 950000, percent: 11.1, return: '+7.2%', risk: 'Very Low' },
        { name: 'Corporate Bonds', value: 560000, percent: 6.5, return: '+8.5%', risk: 'Low' },
        { name: 'Tax-Free Bonds', value: 200000, percent: 2.3, return: '+6.8%', risk: 'Very Low' },
      ]
    },
    {
      category: 'Fixed Deposits',
      allocation: 7,
      recommended: 10,
      status: 'underweight',
      risk: 'Very Low',
      avgReturn: '+6.5%',
      color: '#fcd34d',
      holdings: [
        { name: 'HDFC Bank FD', value: 350000, percent: 4.1, return: '+6.8%', risk: 'Very Low' },
        { name: 'SBI FD', value: 250000, percent: 2.9, return: '+6.2%', risk: 'Very Low' },
      ]
    }
  ];

  const recommendations = [
    {
      type: 'warning',
      priority: 'High',
      message: 'Your equity allocation is 5% higher than recommended. Consider rebalancing to reduce risk.',
      action: 'Reduce equity exposure',
      impact: 'Lower portfolio volatility'
    },
    {
      type: 'info',
      priority: 'Medium',
      message: 'Increase fixed deposit allocation to reach recommended 10% for better stability and liquidity.',
      action: 'Add ₹2.5L to FDs',
      impact: 'Improved safety cushion'
    },
    {
      type: 'success',
      priority: 'Low',
      message: 'Your bond allocation is perfectly balanced at 20%. This provides good stability.',
      action: 'Maintain current',
      impact: 'Optimal risk-reward balance'
    },
    {
      type: 'info',
      priority: 'Medium',
      message: 'Consider international diversification. Currently 0% in global markets.',
      action: 'Add international funds',
      impact: 'Enhanced geographic diversification'
    }
  ];

  const diversificationInsights = [
    { label: 'Asset Classes', value: '4', status: 'Good', icon: PieChart },
    { label: 'Total Holdings', value: '19', status: 'Excellent', icon: BarChart3 },
    { label: 'Sector Coverage', value: '6', status: 'Good', icon: Target },
    { label: 'Risk Score', value: diversificationScore, status: 'Good', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      {/* Correlation Coefficients Card */}
      <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-2xl p-8 border border-purple-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Score */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl text-gray-900">Correlation Coefficients</h2>
                <p className="text-sm text-gray-600">Your portfolio health</p>
              </div>
            </div>
            
            <div className="flex items-end gap-4 mb-4">
              <div className="text-6xl text-gray-900">{correlationScore}</div>
              <div className="text-2xl text-gray-600 mb-2">/100</div>
            </div>
            
            <div className="w-full bg-purple-200 rounded-full h-3 mb-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all"
                style={{ width: `${correlationScore}%` }}
              />
            </div>
            <p className="text-sm text-gray-600">Low correlation = Better diversification</p>
            <p className="text-xs text-gray-500 mt-1">Avg Correlation: {avgCorrelation.toFixed(2)}</p>
          </div>

          {/* Risk Metrics */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <p className="text-xs text-gray-600">Volatility</p>
              </div>
              <p className="text-xl text-gray-900">{riskMetrics.volatility}</p>
              <p className="text-xs text-gray-500 mt-1">Market fluctuation level</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <p className="text-xs text-gray-600">Sharpe Ratio</p>
              </div>
              <p className="text-xl text-gray-900">{riskMetrics.sharpeRatio}</p>
              <p className="text-xs text-gray-500 mt-1">Risk-adjusted returns</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-4 h-4 text-purple-600" />
                <p className="text-xs text-gray-600">Portfolio Beta</p>
              </div>
              <p className="text-xl text-gray-900">{riskMetrics.beta}</p>
              <p className="text-xs text-gray-500 mt-1">Market correlation</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <p className="text-xs text-gray-600">Max Drawdown</p>
              </div>
              <p className="text-xl text-gray-900">{riskMetrics.maxDrawdown}%</p>
              <p className="text-xs text-gray-500 mt-1">Largest decline</p>
            </div>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {diversificationInsights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  insight.status === 'Excellent' ? 'bg-green-100 text-green-700' :
                  insight.status === 'Good' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {insight.status}
                </span>
              </div>
              <p className="text-2xl text-gray-900 mb-1">{insight.value}</p>
              <p className="text-xs text-gray-600">{insight.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Allocation Comparison */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-1">Current vs Recommended Allocation</h3>
          <p className="text-sm text-gray-500 mb-6">How your portfolio compares to ideal allocation</p>
          
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={allocationComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" fill="#93c5fd" name="Current %" radius={[8, 8, 0, 0]} />
              <Bar dataKey="recommended" fill="#e0e7ff" name="Recommended %" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sector Allocation */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-1">Sector Allocation</h3>
          <p className="text-sm text-gray-500 mb-6">Industry-wise portfolio distribution</p>
          
          <ResponsiveContainer width="100%" height={280}>
            <RechartsPC>
              <Pie
                data={sectorAllocation}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ sector, value }) => `${sector}: ${value}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {sectorAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPC>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Correlation Matrix */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-1">📊 Asset Correlation Matrix</h3>
        <p className="text-sm text-gray-500 mb-6">Shows how different assets move together (Range: -1 to +1)</p>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Asset 1</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Asset 2</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Correlation</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Interpretation</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Diversification</th>
              </tr>
            </thead>
            <tbody>
              {correlationMatrix.map((item, index) => {
                const absCorr = Math.abs(item.correlation);
                const isDiversified = absCorr < 0.5;
                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">{item.asset1}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{item.asset2}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        item.correlation < -0.3 ? 'bg-green-100 text-green-700' :
                        item.correlation < 0 ? 'bg-emerald-100 text-emerald-700' :
                        item.correlation < 0.3 ? 'bg-blue-100 text-blue-700' :
                        item.correlation < 0.6 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {item.correlation > 0 ? '+' : ''}{item.correlation.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{item.interpretation}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        isDiversified ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {isDiversified ? '✓ Good' : '⚠ Moderate'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">Understanding Correlation:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-blue-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span><strong>-1.0 to -0.3:</strong> Negative (Best for diversification)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span><strong>-0.3 to +0.5:</strong> Low (Good diversification)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span><strong>+0.5 to +1.0:</strong> High (Poor diversification)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk-Return Radar Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-1">Portfolio Performance Metrics</h3>
        <p className="text-sm text-gray-500 mb-6">Multi-dimensional portfolio analysis</p>
        
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={riskReturnData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 12 }} />
            <Radar name="Score" dataKey="value" stroke="#8b5cf6" fill="#c4b5fd" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Target className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="text-gray-900">Rebalancing Recommendations</h3>
            <p className="text-sm text-gray-500">Expert suggestions to optimize your portfolio</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-5 rounded-xl border-l-4 ${
                rec.type === 'warning'
                  ? 'bg-yellow-50 border-yellow-500'
                  : rec.type === 'success'
                  ? 'bg-green-50 border-green-500'
                  : 'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-start gap-4">
                <AlertCircle
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    rec.type === 'warning'
                      ? 'text-yellow-600'
                      : rec.type === 'success'
                      ? 'text-green-600'
                      : 'text-blue-600'
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      rec.priority === 'High' ? 'bg-red-100 text-red-700' :
                      rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-900 mb-2">{rec.message}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Recommended Action:</p>
                      <p className="text-sm text-gray-900">{rec.action}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600 mb-1">Expected Impact:</p>
                      <p className="text-sm text-gray-900">{rec.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
