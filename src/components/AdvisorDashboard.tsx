import { Users, TrendingUp, DollarSign, Calendar, Clock, Star, AlertCircle, CheckCircle, MessageSquare, BarChart3, Target, Award, PhoneCall, Mail } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export function AdvisorDashboard() {
  // Client stats
  const clientStats = {
    totalClients: 47,
    activeClients: 42,
    newThisMonth: 5,
    totalAUM: 12450000, // Assets Under Management
    avgPortfolioSize: 264893,
    avgReturn: 12.4,
  };

  // Client list
  const clients = [
    {
      id: 1,
      name: 'Amit Patel',
      portfolioValue: 485000,
      returns: 15.2,
      risk: 'Moderate',
      lastContact: '2 days ago',
      status: 'active',
      needsAttention: false,
    },
    {
      id: 2,
      name: 'Sneha Reddy',
      portfolioValue: 125000,
      returns: 8.7,
      risk: 'Low',
      lastContact: '1 week ago',
      status: 'active',
      needsAttention: false,
    },
    {
      id: 3,
      name: 'Rahul Verma',
      portfolioValue: 650000,
      returns: -2.3,
      risk: 'High',
      lastContact: '2 weeks ago',
      status: 'needsReview',
      needsAttention: true,
    },
    {
      id: 4,
      name: 'Priya Kumar',
      portfolioValue: 325000,
      returns: 18.5,
      risk: 'Moderate',
      lastContact: '3 days ago',
      status: 'active',
      needsAttention: false,
    },
    {
      id: 5,
      name: 'Karan Singh',
      portfolioValue: 95000,
      returns: 4.2,
      risk: 'Low',
      lastContact: '1 month ago',
      status: 'inactive',
      needsAttention: true,
    },
  ];

  // Revenue data
  const revenueData = [
    { month: 'Jan', revenue: 45000, clients: 38 },
    { month: 'Feb', revenue: 48000, clients: 40 },
    { month: 'Mar', revenue: 52000, clients: 41 },
    { month: 'Apr', revenue: 49000, clients: 42 },
    { month: 'May', revenue: 55000, clients: 44 },
    { month: 'Jun', revenue: 58000, clients: 47 },
  ];

  // Client portfolio distribution
  const portfolioDistribution = [
    { name: 'Conservative', value: 12, amount: 1200000, color: '#10b981' },
    { name: 'Moderate', value: 23, amount: 5800000, color: '#3b82f6' },
    { name: 'Aggressive', value: 12, amount: 5450000, color: '#f59e0b' },
  ];

  // Upcoming tasks
  const upcomingTasks = [
    {
      id: 1,
      type: 'meeting',
      client: 'Rahul Verma',
      title: 'Portfolio Review Meeting',
      time: 'Today, 2:00 PM',
      priority: 'high',
    },
    {
      id: 2,
      type: 'call',
      client: 'Karan Singh',
      title: 'Follow-up Call',
      time: 'Today, 4:30 PM',
      priority: 'medium',
    },
    {
      id: 3,
      type: 'review',
      client: 'Amit Patel',
      title: 'Quarterly Performance Review',
      time: 'Tomorrow, 10:00 AM',
      priority: 'medium',
    },
    {
      id: 4,
      type: 'email',
      client: 'Sneha Reddy',
      title: 'Send Investment Report',
      time: 'Dec 18, 2024',
      priority: 'low',
    },
  ];

  // Recent recommendations
  const recentRecommendations = [
    {
      id: 1,
      client: 'Amit Patel',
      recommendation: 'Increase banking sector allocation by 10%',
      status: 'accepted',
      date: 'Dec 14, 2024',
    },
    {
      id: 2,
      client: 'Priya Kumar',
      recommendation: 'Book profits in tech stocks',
      status: 'pending',
      date: 'Dec 15, 2024',
    },
    {
      id: 3,
      client: 'Rahul Verma',
      recommendation: 'Reduce risk exposure by 15%',
      status: 'pending',
      date: 'Dec 15, 2024',
    },
  ];

  // Performance metrics
  const performanceMetrics = [
    { metric: 'Avg Client Return', value: '12.4%', change: '+2.1%', positive: true },
    { metric: 'Client Retention', value: '94%', change: '+3%', positive: true },
    { metric: 'Recommendations Accepted', value: '78%', change: '+5%', positive: true },
    { metric: 'Portfolio Rebalances', value: '23', change: '+8', positive: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Advisor Dashboard</h1>
          <p className="text-gray-500">
            Manage your clients and track overall performance
          </p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-md flex items-center gap-2">
          <Users className="w-4 h-4" />
          Add New Client
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/20 font-medium">
              +{clientStats.newThisMonth} new
            </span>
          </div>
          <p className="text-sm text-blue-100 mb-2">Total Clients</p>
          <p className="text-3xl mb-1">{clientStats.totalClients}</p>
          <p className="text-xs text-blue-100">{clientStats.activeClients} active</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/20 font-medium">
              AUM
            </span>
          </div>
          <p className="text-sm text-purple-100 mb-2">Assets Under Management</p>
          <p className="text-3xl mb-1">₹{(clientStats.totalAUM / 10000000).toFixed(2)}Cr</p>
          <p className="text-xs text-purple-100">Across {clientStats.totalClients} portfolios</p>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500 font-medium">
              +{clientStats.avgReturn}%
            </span>
          </div>
          <p className="text-sm text-pink-100 mb-2">Average Returns</p>
          <p className="text-3xl mb-1">{clientStats.avgReturn}%</p>
          <p className="text-xs text-pink-100">YTD performance</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/20 font-medium">
              Avg
            </span>
          </div>
          <p className="text-sm text-indigo-100 mb-2">Avg Portfolio Size</p>
          <p className="text-3xl mb-1">₹{(clientStats.avgPortfolioSize / 100000).toFixed(1)}L</p>
          <p className="text-xs text-indigo-100">Per client</p>
        </div>
      </div>

      {/* Revenue Chart & Client Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-gray-900 mb-1">Revenue Trend</h3>
              <p className="text-sm text-gray-500">Monthly earnings from advisory fees</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">This Month</p>
              <p className="text-xl text-gray-900">₹58,000</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Client Portfolio Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Client Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={portfolioDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {portfolioDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `${value} clients`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {portfolioDistribution.map((item, index) => (
              <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">{item.name}</p>
                <p className="text-sm text-gray-900">{item.value} clients</p>
                <p className="text-xs text-gray-600">₹{(item.amount / 100000).toFixed(1)}L</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-sm text-gray-500 mb-2">{metric.metric}</p>
            <div className="flex items-end justify-between">
              <p className="text-3xl text-gray-900">{metric.value}</p>
              <span className={`text-sm px-2 py-1 rounded ${
                metric.positive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
              }`}>
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Clients & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900">Client Portfolio Overview</h3>
            <button className="text-sm text-purple-600 hover:text-purple-700">View All</button>
          </div>
          <div className="space-y-3">
            {clients.map((client) => (
              <div
                key={client.id}
                className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                  client.needsAttention
                    ? 'bg-red-50 border-red-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white">
                      {client.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-gray-900">{client.name}</p>
                        {client.needsAttention && (
                          <AlertCircle className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <p className="text-sm text-gray-500">Last contact: {client.lastContact}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs px-2 py-1 bg-white rounded border border-gray-200">
                          {client.risk} Risk
                        </span>
                        <span className={`text-xs ${client.returns >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {client.returns >= 0 ? '+' : ''}{client.returns}% return
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900">₹{(client.portfolioValue / 100000).toFixed(1)}L</p>
                    <p className="text-xs text-gray-500">Portfolio Value</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-purple-600" />
            <h3 className="text-gray-900">Upcoming Tasks</h3>
          </div>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className={`p-4 rounded-lg border ${
                task.priority === 'high'
                  ? 'bg-red-50 border-red-200'
                  : task.priority === 'medium'
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-blue-50 border-blue-200'
              }`}>
                <div className="flex items-start gap-3 mb-2">
                  {task.type === 'meeting' && <Calendar className="w-4 h-4 text-gray-600 mt-0.5" />}
                  {task.type === 'call' && <PhoneCall className="w-4 h-4 text-gray-600 mt-0.5" />}
                  {task.type === 'email' && <Mail className="w-4 h-4 text-gray-600 mt-0.5" />}
                  {task.type === 'review' && <CheckCircle className="w-4 h-4 text-gray-600 mt-0.5" />}
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 mb-1">{task.title}</p>
                    <p className="text-xs text-gray-600">{task.client}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {task.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Recommendations */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Target className="w-5 h-5 text-purple-600" />
          <h3 className="text-gray-900">Recent Recommendations</h3>
        </div>
        <div className="space-y-3">
          {recentRecommendations.map((rec) => (
            <div key={rec.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-4">
                {rec.status === 'accepted' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <Clock className="w-5 h-5 text-yellow-600" />
                )}
                <div>
                  <p className="text-sm text-gray-900 mb-1">{rec.recommendation}</p>
                  <p className="text-xs text-gray-500">Client: {rec.client} • {rec.date}</p>
                </div>
              </div>
              <span className={`text-xs px-3 py-1.5 rounded-full ${
                rec.status === 'accepted'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {rec.status === 'accepted' ? 'Accepted' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
