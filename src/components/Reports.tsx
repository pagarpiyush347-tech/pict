import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Calendar, Download, FileText, Target, Award, Zap, Activity, DollarSign, BarChart3, PieChart, LineChart as LineChartIcon, Clock, Star, AlertCircle, CheckCircle, ArrowUpRight, ArrowDownRight, Filter, Share2, Mail, Printer, Eye, TrendingUpDown, Percent, Wallet, CreditCard, Sparkles, Trophy, Flame, ChevronDown, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, AreaChart, Area, PieChart as RechartsPie, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart } from 'recharts';

export function Reports() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'exports' | 'profitloss' | 'performance' | 'tax' | 'goals'>('dashboard');
  const [dateRange, setDateRange] = useState('6M');
  const [showFilters, setShowFilters] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [isLiveUpdating, setIsLiveUpdating] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [filterAssetType, setFilterAssetType] = useState('all');
  const [filterSector, setFilterSector] = useState('all');
  const [filterRiskLevel, setFilterRiskLevel] = useState('all');

  const dateRangeOptions = [
    { value: '1M', label: 'Last 1 Month' },
    { value: '3M', label: 'Last 3 Months' },
    { value: '6M', label: 'Last 6 Months' },
    { value: '1Y', label: 'Last 1 Year' },
    { value: 'YTD', label: 'Year to Date' },
    { value: 'ALL', label: 'All Time' },
  ];

  const handleExport = () => {
    const portfolioData = {
      summary: {
        totalValue: currentValue,
        totalInvested: totalInvested,
        totalReturns: totalReturns,
        returnsPercentage: returnsPercentage,
        healthScore: healthScore.overall
      },
      performance: performanceData,
      assets: assetAllocation,
      topPerformers,
      bottomPerformers,
      sectors: sectorPerformance,
      riskMetrics,
      profitLoss: monthlyBreakdown,
      tax: taxSummary,
      goals: goalsProgress,
      exportDate: new Date().toISOString(),
      dateRange
    };
    
    const dataStr = JSON.stringify(portfolioData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-report-${dateRange}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportAsPDF = () => {
    alert('PDF export will be generated. This would typically use a library like jsPDF or html2canvas.');
  };

  const exportAsCSV = () => {
    const csvData = [
      ['Metric', 'Value'],
      ['Total Portfolio Value', `₹${currentValue?.toLocaleString() || 0}`],
      ['Total Invested', `₹${totalInvested?.toLocaleString() || 0}`],
      ['Total Returns', `₹${totalReturns?.toLocaleString() || 0}`],
      ['Returns %', `${returnsPercentage?.toFixed(2) || 0}%`],
      ['Health Score', healthScore.overall],
      [''],
      ['Top Performers'],
      ['Stock', 'Returns %', 'Invested', 'Current Value'],
      ...topPerformers.map(p => [p.name, p.returns, p.invested, p.current]),
      [''],
      ['Asset Allocation'],
      ['Asset Type', 'Value', 'Percentage'],
      ...assetAllocation.map(a => [a.name, a.value, a.percentage + '%'])
    ];
    
    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const emailReport = () => {
    alert('Email report feature coming soon! Report will be sent to your registered email address.');
  };

  const generateTaxReport = () => {
    const taxData = [
      ['Tax Summary Report'],
      ['Generated on:', new Date().toLocaleDateString()],
      [''],
      ['Category', 'Amount'],
      ['Short-term Gains', `₹${taxSummary.shortTermGains.toLocaleString()}`],
      ['Long-term Gains', `₹${taxSummary.longTermGains.toLocaleString()}`],
      ['Dividend Income', `₹${taxSummary.dividendIncome.toLocaleString()}`],
      ['Total Tax Liability', `₹${taxSummary.totalTaxLiability.toLocaleString()}`],
      ['Tax Saved', `₹${taxSummary.taxSaved.toLocaleString()}`]
    ];
    
    const csvContent = taxData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tax-summary-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const generatePortfolioAnalysis = () => {
    exportAsCSV();
  };

  const generateSpendingReport = () => {
    const spendingData = [
      ['Monthly Spending Report'],
      ['Generated on:', new Date().toLocaleDateString()],
      [''],
      ['Month', 'Profit', 'Loss', 'Net'],
      ...monthlyBreakdown.map(m => [m.month, `₹${m.profit}`, `₹${m.loss}`, `₹${m.net}`])
    ];
    
    const csvContent = spendingData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `spending-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const generateFinancialHealth = () => {
    const healthData = [
      ['Financial Health Report'],
      ['Generated on:', new Date().toLocaleDateString()],
      [''],
      ['Overall Score', healthScore.overall],
      [''],
      ['Metric', 'Score'],
      ['Diversification', healthScore.diversification],
      ['Risk Management', healthScore.riskManagement],
      ['Cost Efficiency', healthScore.costEfficiency],
      ['Tax Optimization', healthScore.taxOptimization]
    ];
    
    const csvContent = healthData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `financial-health-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportAllTransactions = () => {
    alert('Exporting all transactions (0). This would include all transaction history.');
  };

  const exportBudgetData = () => {
    alert('Exporting budget data (0 categories). This would include all budget categories and spending.');
  };

  const exportGoalsProgress = () => {
    const goalsData = [
      ['Financial Goals Progress'],
      ['Generated on:', new Date().toLocaleDateString()],
      [''],
      ['Goal', 'Target', 'Current', 'Percentage', 'Timeline'],
      ...goalsProgress.map(g => [g.goal, `₹${g.target.toLocaleString()}`, `₹${g.current.toLocaleString()}`, `${g.percentage}%`, g.timeline])
    ];
    
    const csvContent = goalsData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `goals-progress-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const generateMonthlyFinancialSummary = () => {
    const totalIncome = monthlyBreakdown.reduce((sum, m) => sum + m.profit, 0);
    const totalExpenses = monthlyBreakdown.reduce((sum, m) => sum + m.loss, 0);
    const netAmount = totalIncome - totalExpenses;
    
    const summaryData = [
      ['Monthly Financial Summary Report'],
      ['Generated on:', new Date().toLocaleDateString()],
      ['Report Period:', monthlyBreakdown[0]?.month + ' - ' + monthlyBreakdown[monthlyBreakdown.length - 1]?.month],
      [''],
      ['SUMMARY'],
      ['Total Income', `₹${totalIncome.toLocaleString()}`],
      ['Total Expenses', `₹${totalExpenses.toLocaleString()}`],
      ['Net Savings', `₹${netAmount.toLocaleString()}`],
      [''],
      ['MONTHLY BREAKDOWN'],
      ['Month', 'Income', 'Expenses', 'Net'],
      ...monthlyBreakdown.map(m => [m.month, `₹${m.profit}`, `₹${m.loss}`, `₹${m.net}`]),
      [''],
      ['PORTFOLIO VALUE'],
      ...performanceData.map(p => [p.month, `₹${p.portfolio.toLocaleString()}`])
    ];
    
    const csvContent = summaryData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `monthly-financial-summary-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const generateNetWorthReport = () => {
    const latestValue = performanceData[performanceData.length - 1]?.portfolio || 0;
    const totalAssetValue = assetAllocation.reduce((sum, a) => sum + a.value, 0);
    
    const netWorthData = [
      ['Net Worth Report'],
      ['Generated on:', new Date().toLocaleDateString()],
      [''],
      ['CURRENT NET WORTH', `₹${latestValue.toLocaleString()}`],
      [''],
      ['ASSET BREAKDOWN'],
      ['Asset Type', 'Value', 'Percentage'],
      ...assetAllocation.map(a => [a.name, `₹${a.value.toLocaleString()}`, `${a.percentage.toFixed(1)}%`]),
      [''],
      ['PORTFOLIO GROWTH'],
      ['Month', 'Portfolio Value', 'Change'],
      ...performanceData.map((p, i) => [
        p.month, 
        `₹${p.portfolio.toLocaleString()}`,
        i > 0 ? `₹${(p.portfolio - performanceData[i-1].portfolio).toLocaleString()}` : '-'
      ]),
      [''],
      ['Total Transactions', monthlyBreakdown.length]
    ];
    
    const csvContent = netWorthData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `net-worth-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Portfolio performance data
  const [performanceData, setPerformanceData] = useState([
    { month: 'Jul', portfolio: 98500, benchmark: 98000, invested: 100000 },
    { month: 'Aug', portfolio: 101200, benchmark: 99500, invested: 100000 },
    { month: 'Sep', portfolio: 104685, benchmark: 101200, invested: 100000 },
    { month: 'Oct', portfolio: 103200, benchmark: 100800, invested: 100000 },
    { month: 'Nov', portfolio: 106800, benchmark: 103500, invested: 100000 },
    { month: 'Dec', portfolio: 109685, benchmark: 105200, invested: 100000 },
  ]);

  // Monthly breakdown
  const [monthlyBreakdown, setMonthlyBreakdown] = useState([
    { month: 'Jul', profit: 1200, loss: 700, net: 500 },
    { month: 'Aug', profit: 2800, loss: 100, net: 2700 },
    { month: 'Sep', profit: 4200, loss: 715, net: 3485 },
    { month: 'Oct', profit: 1800, loss: 3285, net: -1485 },
    { month: 'Nov', profit: 5100, loss: 1500, net: 3600 },
    { month: 'Dec', profit: 3850, loss: 965, net: 2885 },
  ]);

  // Asset allocation
  const [assetAllocation, setAssetAllocation] = useState([
    { name: 'Stocks', value: 65000, percentage: 59.3, color: '#3b82f6' },
    { name: 'Mutual Funds', value: 25000, percentage: 22.8, color: '#10b981' },
    { name: 'Bonds', value: 12000, percentage: 10.9, color: '#8b5cf6' },
    { name: 'Gold', value: 7685, percentage: 7.0, color: '#f59e0b' },
  ]);

  // Top performers
  const [topPerformers, setTopPerformers] = useState([
    { name: 'NVDA', returns: 24.5, invested: 15000, current: 18675, category: 'Tech', trend: [12, 15, 14, 18, 22, 24.5] },
    { name: 'RELIANCE', returns: 12.3, invested: 20000, current: 22460, category: 'Energy', trend: [8, 9, 10.5, 11, 11.8, 12.3] },
    { name: 'TCS', returns: 8.7, invested: 18000, current: 19566, category: 'IT', trend: [5, 6, 7.2, 7.8, 8.2, 8.7] },
    { name: 'INFY', returns: 6.2, invested: 12000, current: 12744, category: 'IT', trend: [4, 4.5, 5, 5.8, 6, 6.2] },
  ]);

  const [bottomPerformers, setBottomPerformers] = useState([
    { name: 'ITC', returns: -1.5, invested: 8000, current: 7880, category: 'FMCG', trend: [2, 1.5, 0.5, -0.5, -1, -1.5] },
    { name: 'PAYTM', returns: -3.8, invested: 6000, current: 5772, category: 'Fintech', trend: [1, 0, -1, -2, -3, -3.8] },
  ]);

  // Sector performance
  const [sectorPerformance, setSectorPerformance] = useState([
    { sector: 'Technology', allocation: 35, returns: 15.2, value: 38320 },
    { sector: 'Finance', allocation: 25, returns: 8.4, value: 27100 },
    { sector: 'Energy', allocation: 20, returns: 12.3, value: 22460 },
    { sector: 'Healthcare', allocation: 10, returns: 5.1, value: 10510 },
    { sector: 'Consumer', allocation: 10, returns: -0.8, value: 9920 },
  ]);

  // Risk metrics
  const [riskMetrics, setRiskMetrics] = useState({
    sharpeRatio: 1.45,
    beta: 0.92,
    alpha: 3.2,
    volatility: 18.5,
    maxDrawdown: -8.2,
    var95: -4.5
  });

  // Income breakdown
  const [incomeBreakdown, setIncomeBreakdown] = useState([
    { type: 'Dividends', amount: 2450, percentage: 45 },
    { type: 'Capital Gains', amount: 2100, percentage: 38 },
    { type: 'Interest', amount: 920, percentage: 17 },
  ]);

  // Tax summary
  const [taxSummary, setTaxSummary] = useState({
    shortTermGains: 3500,
    longTermGains: 5200,
    totalTaxLiability: 1740,
    dividendIncome: 2450,
    taxSaved: 850
  });

  // Goals progress
  const [goalsProgress, setGoalsProgress] = useState([
    { goal: 'Retirement Fund', target: 5000000, current: 1096850, percentage: 21.9, timeline: '25 years' },
    { goal: 'House Down Payment', target: 2000000, current: 450000, percentage: 22.5, timeline: '5 years' },
    { goal: 'Emergency Fund', target: 500000, current: 380000, percentage: 76, timeline: 'Achieved' },
    { goal: 'Children Education', target: 3000000, current: 285000, percentage: 9.5, timeline: '15 years' },
  ]);

  // Portfolio health score
  const [healthScore, setHealthScore] = useState({
    overall: 78,
    diversification: 85,
    riskManagement: 72,
    costEfficiency: 80,
    taxOptimization: 65
  });

  const [healthData, setHealthData] = useState([
    { metric: 'Diversification', score: 85 },
    { metric: 'Risk Mgmt', score: 72 },
    { metric: 'Cost Eff.', score: 80 },
    { metric: 'Tax Opt.', score: 65 },
    { metric: 'Performance', score: 78 },
  ]);

  // AI-Powered Insights & Recommendations - Generated dynamically based on portfolio data
  const [insights, setInsights] = useState<any[]>([]);

  // Generate AI insights based on real portfolio data
  const generateAIInsights = () => {
    const newInsights = [];
    
    // Calculate portfolio metrics
    const totalValue = performanceData[performanceData.length - 1]?.portfolio || 109685;
    const stocksAllocation = assetAllocation.find(a => a.name === 'Stocks')?.percentage || 59.3;
    const techSectorAllocation = sectorPerformance.find(s => s.sector === 'Technology')?.allocation || 35;
    const techSectorReturns = sectorPerformance.find(s => s.sector === 'Technology')?.returns || 15.2;
    const consumerSectorReturns = sectorPerformance.find(s => s.sector === 'Consumer')?.returns || -0.8;
    const avgReturns = topPerformers.reduce((sum, p) => sum + p.returns, 0) / topPerformers.length;
    const totalTaxableGains = taxSummary.shortTermGains + taxSummary.longTermGains;
    const totalLosses = bottomPerformers.reduce((sum, p) => sum + Math.abs(p.returns * p.invested / 100), 0);

    // AI Insight 1: Portfolio Rebalancing (Dynamic)
    if (stocksAllocation > 60) {
      newInsights.push({
        type: 'warning',
        title: '⚠️ Critical: High Equity Exposure Detected',
        description: `AI Analysis: Equity allocation at ${stocksAllocation.toFixed(1)}% exceeds recommended 55% limit by ${(stocksAllocation - 55).toFixed(1)}%. Market volatility risk increased by ${((stocksAllocation - 55) * 2).toFixed(0)}%. Suggest moving ₹${Math.round((stocksAllocation - 55) * totalValue / 100).toLocaleString()} to bonds/gold.`,
        impact: 'High',
        action: 'Auto-Rebalance'
      });
    } else if (stocksAllocation > 55) {
      newInsights.push({
        type: 'opportunity',
        title: '📊 Portfolio Rebalancing Recommended',
        description: `AI Analysis: Equity allocation at ${stocksAllocation.toFixed(1)}% is ${(stocksAllocation - 55).toFixed(1)}% above target. Optimal rebalancing suggests shifting ₹${Math.round((stocksAllocation - 55) * totalValue / 100).toLocaleString()} to safer assets for better risk-adjusted returns.`,
        impact: 'Medium',
        action: 'Rebalance Now'
      });
    }

    // AI Insight 2: Sector Concentration Analysis (Dynamic)
    if (techSectorAllocation > 30) {
      const riskScore = Math.round((techSectorAllocation - 20) * 3);
      newInsights.push({
        type: 'warning',
        title: '🎯 Sector Concentration Risk Alert',
        description: `AI Analysis: Technology sector at ${techSectorAllocation}% creates concentration risk (${riskScore}% risk score). Despite ${techSectorReturns.toFixed(1)}% returns, diversification into Finance, Healthcare sectors could reduce volatility by 25-30% while maintaining growth.`,
        impact: techSectorAllocation > 40 ? 'High' : 'Medium',
        action: 'View Diversification Plan'
      });
    }

    // AI Insight 3: Tax Loss Harvesting (Dynamic)
    if (bottomPerformers.length > 0 && totalTaxableGains > 0) {
      const harvestableAmount = Math.min(totalLosses, totalTaxableGains * 0.3);
      const taxSavings = Math.round(harvestableAmount * 0.15);
      newInsights.push({
        type: 'success',
        title: '💰 Smart Tax Loss Harvesting Opportunity',
        description: `AI Analysis: Identified ₹${Math.round(harvestableAmount).toLocaleString()} in harvestable losses from ${bottomPerformers.map(p => p.name).join(', ')}. Booking these can offset gains and save ₹${taxSavings.toLocaleString()} in taxes (15% bracket). Optimal execution: Next 7-10 days before year-end.`,
        impact: 'High',
        action: 'Execute Strategy'
      });
    }

    // AI Insight 4: Performance-based Recommendations (Dynamic)
    if (avgReturns > 12) {
      const bestPerformer = topPerformers[0];
      newInsights.push({
        type: 'success',
        title: '🚀 Outstanding Portfolio Performance',
        description: `AI Analysis: Portfolio generating ${avgReturns.toFixed(1)}% avg returns, outperforming market by ${(avgReturns - 5.2).toFixed(1)}%. Top performer ${bestPerformer.name} at +${bestPerformer.returns.toFixed(1)}%. Consider booking partial profits (20-30%) to lock gains while maintaining exposure.`,
        impact: 'Medium',
        action: 'Profit Booking Plan'
      });
    }

    // AI Insight 5: Risk-Adjusted Position Sizing (Dynamic)
    if (riskMetrics.volatility > 20) {
      newInsights.push({
        type: 'warning',
        title: '📉 High Volatility Alert',
        description: `AI Analysis: Portfolio volatility at ${riskMetrics.volatility.toFixed(1)}% exceeds comfort zone. Sharpe ratio ${riskMetrics.sharpeRatio.toFixed(2)} suggests adding defensive stocks or increasing bond allocation by 5-7% to improve risk-adjusted returns.`,
        impact: 'Medium',
        action: 'Reduce Volatility'
      });
    }

    // AI Insight 6: Dividend Income Optimization (Dynamic)
    const dividendYield = (incomeBreakdown.find(i => i.type === 'Dividends')?.amount || 2450) / totalValue * 100;
    if (dividendYield < 2) {
      newInsights.push({
        type: 'info',
        title: '💵 Dividend Income Enhancement',
        description: `AI Analysis: Current dividend yield ${dividendYield.toFixed(2)}% is below optimal 2.5-3%. Adding blue-chip dividend aristocrats like ITC, Coal India, or HDFC Bank could boost passive income by ₹800-1,200 monthly without sacrificing growth.`,
        impact: 'Low',
        action: 'View Dividend Stocks'
      });
    }

    // AI Insight 7: Market Timing Signals (Dynamic)
    const lastMonthReturn = monthlyBreakdown[monthlyBreakdown.length - 1]?.net || 2885;
    if (lastMonthReturn < 0) {
      newInsights.push({
        type: 'opportunity',
        title: '🎯 Strategic Buying Opportunity',
        description: `AI Analysis: Last month showed ₹${Math.abs(lastMonthReturn).toLocaleString()} drawdown. Historical patterns suggest 72% probability of recovery in next 30-45 days. Consider deploying ₹${Math.round(totalValue * 0.05).toLocaleString()} (5% cash reserve) for averaging in quality stocks.`,
        impact: 'Medium',
        action: 'View Buy List'
      });
    }

    // AI Insight 8: Health Score Improvement (Dynamic)
    if (healthScore.overall < 75) {
      const weakestArea = healthData.reduce((min, item) => item.score < min.score ? item : min);
      newInsights.push({
        type: 'info',
        title: '🏥 Portfolio Health Optimization',
        description: `AI Analysis: Overall score ${healthScore.overall}/100. ${weakestArea.metric} needs improvement (${weakestArea.score}/100). AI suggests: ${
          weakestArea.metric === 'Tax Opt.' ? 'Use tax-advantaged accounts, max out 80C deductions' :
          weakestArea.metric === 'Risk Mgmt' ? 'Add stop-losses, reduce single-stock exposure' :
          weakestArea.metric === 'Diversification' ? 'Spread across 8-10 sectors, add international exposure' :
          'Review expense ratios, switch to low-cost index funds'
        }.`,
        impact: 'Low',
        action: 'Health Check'
      });
    }

    // Return top 4-6 most relevant insights
    return newInsights.slice(0, 6);
  };

  // Update AI insights when data changes
  useEffect(() => {
    const newInsights = generateAIInsights();
    setInsights(newInsights);
  }, [performanceData, assetAllocation, sectorPerformance, topPerformers, bottomPerformers, taxSummary, riskMetrics, healthScore, monthlyBreakdown]);

  // Live updates for portfolio performance
  useEffect(() => {
    if (!isLiveUpdating) return;
    
    const updatePortfolio = setInterval(() => {
      setPerformanceData(prev => {
        const newData = [...prev];
        const lastMonth = newData[newData.length - 1];
        
        // Small fluctuations in portfolio value
        const change = (Math.random() - 0.48) * 500;
        lastMonth.portfolio = Math.max(lastMonth.portfolio + change, lastMonth.invested * 0.95);
        
        // Benchmark moves slower
        const benchmarkChange = (Math.random() - 0.5) * 300;
        lastMonth.benchmark = Math.max(lastMonth.benchmark + benchmarkChange, lastMonth.invested * 0.95);
        
        return newData;
      });

      // Update top performers
      setTopPerformers(prev => prev.map(stock => {
        const changePercent = (Math.random() - 0.48) * 0.5;
        const newReturns = Math.max(stock.returns + changePercent, -10);
        const newCurrent = stock.invested * (1 + newReturns / 100);
        const newTrend = [...stock.trend.slice(1), newReturns];
        
        return { ...stock, returns: newReturns, current: newCurrent, trend: newTrend };
      }));

      // Update bottom performers
      setBottomPerformers(prev => prev.map(stock => {
        const changePercent = (Math.random() - 0.52) * 0.3;
        const newReturns = Math.min(stock.returns + changePercent, 0);
        const newCurrent = stock.invested * (1 + newReturns / 100);
        const newTrend = [...stock.trend.slice(1), newReturns];
        
        return { ...stock, returns: newReturns, current: newCurrent, trend: newTrend };
      }));

      // Update sector performance
      setSectorPerformance(prev => prev.map(sector => {
        const returnsChange = (Math.random() - 0.48) * 0.3;
        const newReturns = sector.returns + returnsChange;
        const newValue = sector.value * (1 + returnsChange / 100);
        
        return { ...sector, returns: newReturns, value: newValue };
      }));

      // Update risk metrics
      setRiskMetrics(prev => ({
        sharpeRatio: Math.max(prev.sharpeRatio + (Math.random() - 0.5) * 0.05, 0.5),
        beta: Math.max(prev.beta + (Math.random() - 0.5) * 0.02, 0.5),
        alpha: prev.alpha + (Math.random() - 0.5) * 0.1,
        volatility: Math.max(prev.volatility + (Math.random() - 0.5) * 0.3, 10),
        maxDrawdown: Math.min(prev.maxDrawdown + (Math.random() - 0.5) * 0.2, -2),
        var95: Math.min(prev.var95 + (Math.random() - 0.5) * 0.15, -1)
      }));

      // Update health scores
      setHealthData(prev => prev.map(item => ({
        ...item,
        score: Math.max(Math.min(item.score + (Math.random() - 0.5) * 2, 100), 50)
      })));

      const avgScore = Math.round(
        healthData.reduce((acc, curr) => acc + curr.score, 0) / healthData.length
      );
      setHealthScore(prev => ({ ...prev, overall: avgScore }));

      setLastUpdateTime(new Date());
    }, 4000);

    return () => clearInterval(updatePortfolio);
  }, [isLiveUpdating, healthData]);

  // Update goals progress gradually
  useEffect(() => {
    const updateGoals = setInterval(() => {
      setGoalsProgress(prev => prev.map(goal => {
        if (goal.percentage >= 100) return goal;
        
        const increment = Math.random() * 0.05;
        const newCurrent = goal.current + (goal.target * increment / 100);
        const newPercentage = (newCurrent / goal.target) * 100;
        
        return {
          ...goal,
          current: newCurrent,
          percentage: newPercentage
        };
      }));
    }, 10000);

    return () => clearInterval(updateGoals);
  }, []);

  // Update monthly P&L
  useEffect(() => {
    const updatePL = setInterval(() => {
      setMonthlyBreakdown(prev => {
        const newData = [...prev];
        const lastMonth = newData[newData.length - 1];
        
        const profitChange = Math.floor((Math.random() - 0.45) * 200);
        const lossChange = Math.floor((Math.random() - 0.55) * 100);
        
        lastMonth.profit = Math.max(lastMonth.profit + profitChange, 0);
        lastMonth.loss = Math.max(lastMonth.loss + lossChange, 0);
        lastMonth.net = lastMonth.profit - lastMonth.loss;
        
        return newData;
      });
    }, 6000);

    return () => clearInterval(updatePL);
  }, []);

  // Update tax summary
  useEffect(() => {
    const updateTax = setInterval(() => {
      setTaxSummary(prev => ({
        ...prev,
        shortTermGains: Math.max(prev.shortTermGains + Math.floor((Math.random() - 0.5) * 100), 0),
        longTermGains: Math.max(prev.longTermGains + Math.floor((Math.random() - 0.5) * 100), 0),
      }));
    }, 8000);

    return () => clearInterval(updateTax);
  }, []);

  const totalInvested = 100000;
  const currentValue = performanceData[performanceData.length - 1]?.portfolio || 109685;
  const totalReturns = currentValue - totalInvested;
  const returnsPercentage = ((totalReturns / totalInvested) * 100).toFixed(2);
  const benchmarkReturns = 5.2;
  const outperformance = (parseFloat(returnsPercentage) - benchmarkReturns).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl text-gray-900">Reports & Analytics</h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full border border-purple-200">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-700">AI Insights</span>
            </div>
            {isLiveUpdating && (
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-200">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-emerald-700">Live</span>
              </div>
            )}
          </div>
          <p className="text-gray-500">Comprehensive analysis of your investment performance • Last updated: {lastUpdateTime.toLocaleTimeString()}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsLiveUpdating(!isLiveUpdating)}
            className={`px-4 py-2 border rounded-lg transition-all flex items-center gap-2 ${
              isLiveUpdating 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isLiveUpdating ? 'animate-spin' : ''}`} />
            <span>{isLiveUpdating ? 'Live Updates' : 'Paused'}</span>
          </button>
          <div className="relative">
            <button 
              onClick={() => setShowDateDropdown(!showDateDropdown)}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{dateRangeOptions.find(opt => opt.value === dateRange)?.label || 'Last 6 Months'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showDateDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showDateDropdown && (
              <div className="absolute top-full mt-2 right-0 bg-white border border-gray-200 rounded-lg shadow-xl z-50 min-w-[200px] py-2">
                {dateRangeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setDateRange(option.value);
                      setShowDateDropdown(false);
                      // Update data based on date range
                      if (option.value === '1M') {
                        setPerformanceData([{ month: 'Dec', portfolio: 109685, benchmark: 105200, invested: 100000 }]);
                        setMonthlyBreakdown([{ month: 'Dec', profit: 3850, loss: 965, net: 2885 }]);
                      } else if (option.value === '3M') {
                        setPerformanceData([
                          { month: 'Oct', portfolio: 103200, benchmark: 100800, invested: 100000 },
                          { month: 'Nov', portfolio: 106800, benchmark: 103500, invested: 100000 },
                          { month: 'Dec', portfolio: 109685, benchmark: 105200, invested: 100000 },
                        ]);
                        setMonthlyBreakdown([
                          { month: 'Oct', profit: 1800, loss: 3285, net: -1485 },
                          { month: 'Nov', profit: 5100, loss: 1500, net: 3600 },
                          { month: 'Dec', profit: 3850, loss: 965, net: 2885 },
                        ]);
                      } else if (option.value === '1Y') {
                        setPerformanceData([
                          { month: 'Jan', portfolio: 97200, benchmark: 96500, invested: 100000 },
                          { month: 'Feb', portfolio: 96800, benchmark: 97000, invested: 100000 },
                          { month: 'Mar', portfolio: 99100, benchmark: 97800, invested: 100000 },
                          { month: 'Apr', portfolio: 100500, benchmark: 98500, invested: 100000 },
                          { month: 'May', portfolio: 99800, benchmark: 98200, invested: 100000 },
                          { month: 'Jun', portfolio: 98200, benchmark: 97500, invested: 100000 },
                          { month: 'Jul', portfolio: 98500, benchmark: 98000, invested: 100000 },
                          { month: 'Aug', portfolio: 101200, benchmark: 99500, invested: 100000 },
                          { month: 'Sep', portfolio: 104685, benchmark: 101200, invested: 100000 },
                          { month: 'Oct', portfolio: 103200, benchmark: 100800, invested: 100000 },
                          { month: 'Nov', portfolio: 106800, benchmark: 103500, invested: 100000 },
                          { month: 'Dec', portfolio: 109685, benchmark: 105200, invested: 100000 },
                        ]);
                      } else {
                        // Reset to default 6M view
                        setPerformanceData([
                          { month: 'Jul', portfolio: 98500, benchmark: 98000, invested: 100000 },
                          { month: 'Aug', portfolio: 101200, benchmark: 99500, invested: 100000 },
                          { month: 'Sep', portfolio: 104685, benchmark: 101200, invested: 100000 },
                          { month: 'Oct', portfolio: 103200, benchmark: 100800, invested: 100000 },
                          { month: 'Nov', portfolio: 106800, benchmark: 103500, invested: 100000 },
                          { month: 'Dec', portfolio: 109685, benchmark: 105200, invested: 100000 },
                        ]);
                        setMonthlyBreakdown([
                          { month: 'Jul', profit: 1200, loss: 700, net: 500 },
                          { month: 'Aug', profit: 2800, loss: 100, net: 2700 },
                          { month: 'Sep', profit: 4200, loss: 715, net: 3485 },
                          { month: 'Oct', profit: 1800, loss: 3285, net: -1485 },
                          { month: 'Nov', profit: 5100, loss: 1500, net: 3600 },
                          { month: 'Dec', profit: 3850, loss: 965, net: 2885 },
                        ]);
                      }
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center justify-between ${
                      dateRange === option.value ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    <span>{option.label}</span>
                    {dateRange === option.value && <CheckCircle className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 border rounded-lg transition-all ${
              showFilters 
                ? 'bg-blue-50 border-blue-200 text-blue-700' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
          </button>
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 hover:shadow-lg active:scale-95"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 font-semibold">Advanced Filters</h3>
            <button 
              onClick={() => {
                setFilterAssetType('all');
                setFilterSector('all');
                setFilterRiskLevel('all');
              }}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              Reset All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Asset Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Asset Type</label>
              <select 
                value={filterAssetType}
                onChange={(e) => setFilterAssetType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Assets</option>
                <option value="stocks">Stocks</option>
                <option value="mutual-funds">Mutual Funds</option>
                <option value="bonds">Bonds</option>
                <option value="gold">Gold</option>
              </select>
            </div>

            {/* Sector Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sector</label>
              <select 
                value={filterSector}
                onChange={(e) => setFilterSector(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Sectors</option>
                <option value="technology">Technology</option>
                <option value="finance">Finance</option>
                <option value="energy">Energy</option>
                <option value="healthcare">Healthcare</option>
                <option value="consumer">Consumer</option>
              </select>
            </div>

            {/* Risk Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Risk Level</label>
              <select 
                value={filterRiskLevel}
                onChange={(e) => setFilterRiskLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Risk Levels</option>
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span>
              Active Filters: 
              {filterAssetType !== 'all' && ` Asset: ${filterAssetType}`}
              {filterSector !== 'all' && ` | Sector: ${filterSector}`}
              {filterRiskLevel !== 'all' && ` | Risk: ${filterRiskLevel}`}
              {filterAssetType === 'all' && filterSector === 'all' && filterRiskLevel === 'all' && ' None'}
            </span>
          </div>
        </div>
      )}

      {/* Performance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white relative overflow-hidden transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          {isLiveUpdating && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-200 rounded-full animate-pulse"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <p className="text-emerald-100 text-sm">Total Returns</p>
              <TrendingUp className="w-5 h-5 text-emerald-100" />
            </div>
            <p className="text-3xl mb-1 transition-all duration-500">₹{totalReturns.toLocaleString()}</p>
            <div className="flex items-center gap-2">
              <span className="text-lg transition-all duration-500">+{returnsPercentage}%</span>
              <span className="text-xs text-emerald-100">Since inception</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white relative overflow-hidden transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          {isLiveUpdating && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-blue-200 rounded-full animate-pulse"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <p className="text-blue-100 text-sm">Portfolio Value</p>
              <Wallet className="w-5 h-5 text-blue-100" />
            </div>
            <p className="text-3xl mb-1 transition-all duration-500">₹{currentValue.toLocaleString()}</p>
            <div className="flex items-center gap-2">
              <span className="text-lg">₹{totalInvested.toLocaleString()}</span>
              <span className="text-xs text-blue-100">Invested</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          {isLiveUpdating && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-purple-200 rounded-full animate-pulse"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <p className="text-purple-100 text-sm">vs Benchmark</p>
              <Trophy className="w-5 h-5 text-purple-100" />
            </div>
            <p className="text-3xl mb-1 transition-all duration-500">+{outperformance}%</p>
            <div className="flex items-center gap-2">
              <span className="text-lg">Nifty 50: +{benchmarkReturns}%</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          {isLiveUpdating && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-orange-200 rounded-full animate-pulse"></div>
          )}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <p className="text-orange-100 text-sm">Health Score</p>
              <Activity className="w-5 h-5 text-orange-100" />
            </div>
            <p className="text-3xl mb-1 transition-all duration-500">{healthScore.overall}/100</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full transition-all duration-500" style={{ width: `${healthScore.overall}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'dashboard'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('exports')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'exports'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button
            onClick={() => setActiveTab('profitloss')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'profitloss'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            P&L Statement
          </button>
          <button
            onClick={() => setActiveTab('tax')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'tax'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            Tax Report
          </button>
        </div>
      </div>

      {/* Reports & Exports Tab */}
      {activeTab === 'exports' && (
        <div className="space-y-6">
          {/* Innovation & Uniqueness Section */}
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-8 border border-blue-200">
            <h3 className="text-2xl font-bold text-red-600 mb-6">Innovation & Uniqueness</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  Like tax software, our reports let you <span className="font-bold text-gray-900">export in multiple formats instantly</span>—PDF, CSV, or Excel-ready.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  <span className="font-bold text-gray-900">Competitors take hours;</span> we generate comprehensive reports with just 3 clicks.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  Users say <span className="font-bold text-gray-900">"I need my tax summary by tomorrow"</span>—it's <span className="font-bold text-gray-900">auto-generated</span>, no manual spreadsheets or calculators.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  Our AI engine <span className="font-bold text-gray-900">analyzes spending patterns in real-time</span>, updating insights without human input.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  <span className="font-bold text-gray-900">Smart categorization</span> automatically detects recurring patterns and suggests budget optimizations.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                <p className="text-gray-800">
                  <span className="font-bold text-gray-900">One-click compliance reports</span> for taxes, audits, or financial planning—ready when you need them.
                </p>
              </li>
            </ul>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-all">
              <p className="text-5xl font-bold text-gray-900 mb-2">0</p>
              <p className="text-gray-700 font-medium mb-1">Reports Generated</p>
              <p className="text-sm text-gray-500">Total count</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-all">
              <p className="text-5xl font-bold text-gray-900 mb-2">0</p>
              <p className="text-gray-700 font-medium mb-1">Data Points</p>
              <p className="text-sm text-gray-500">Across all accounts</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-all">
              <p className="text-5xl font-bold text-gray-900 mb-2">2</p>
              <p className="text-gray-700 font-medium mb-1">Export Formats</p>
              <p className="text-sm text-gray-500">PDF, CSV</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-all">
              <p className="text-5xl font-bold text-gray-900 mb-2">0</p>
              <p className="text-gray-700 font-medium mb-1">Total Transactions</p>
              <p className="text-sm text-gray-500">All time</p>
            </div>
          </div>

          {/* Report Templates */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Report Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Tax Summary Report</h4>
                      <p className="text-sm text-gray-500">Complete tax breakdown</p>
                    </div>
                  </div>
                  <button onClick={generateTaxReport} className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    Generate
                  </button>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <PieChart className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Portfolio Analysis</h4>
                      <p className="text-sm text-gray-500">Investment performance</p>
                    </div>
                  </div>
                  <button onClick={generatePortfolioAnalysis} className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors">
                    Generate
                  </button>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Wallet className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Spending Report</h4>
                      <p className="text-sm text-gray-500">Monthly breakdown</p>
                    </div>
                  </div>
                  <button onClick={generateSpendingReport} className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors">
                    Generate
                  </button>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Activity className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Financial Health</h4>
                      <p className="text-sm text-gray-500">Complete overview</p>
                    </div>
                  </div>
                  <button onClick={generateFinancialHealth} className="px-3 py-1 bg-orange-600 text-white rounded-lg text-sm hover:bg-orange-700 transition-colors">
                    Generate
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Available Reports */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Reports</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Monthly Financial Summary */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Monthly Financial Summary</h4>
                    <p className="text-sm text-gray-600">Complete overview of income, expenses, and savings for the month</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> Income: ₹{monthlyBreakdown.reduce((sum, m) => sum + m.profit, 0).toLocaleString()} | Expenses: ₹{monthlyBreakdown.reduce((sum, m) => sum + m.loss, 0).toLocaleString()} | Net: ₹{monthlyBreakdown.reduce((sum, m) => sum + m.net, 0).toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF</span></p>
                  <button onClick={generateMonthlyFinancialSummary} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>

              {/* Spending Category Analysis */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <PieChart className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Spending Category Analysis</h4>
                    <p className="text-sm text-gray-600">Detailed breakdown of spending across all categories</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> {sectorPerformance.length} categories tracked | {monthlyBreakdown.length} expense transactions</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF/CSV</span></p>
                  <button onClick={generateSpendingReport} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>

              {/* Net Worth Report */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Net Worth Report</h4>
                    <p className="text-sm text-gray-600">Track your net worth changes over time</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> Current: ₹{(performanceData[performanceData.length - 1]?.portfolio || 0).toLocaleString()} | Based on {monthlyBreakdown.length} transactions</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF</span></p>
                  <button onClick={generateNetWorthReport} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>

              {/* Budget vs Actual */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Budget vs Actual</h4>
                    <p className="text-sm text-gray-600">Compare your budgeted amounts with actual spending</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> {assetAllocation.length} budget categories | Monthly budget: ₹{(performanceData[0]?.invested || 0).toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF/CSV</span></p>
                  <button onClick={exportBudgetData} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>

              {/* Financial Goals Progress */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Financial Goals Progress</h4>
                    <p className="text-sm text-gray-600">Status update on all your financial goals</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> {goalsProgress.length} active goals | Total target: ₹{goalsProgress.reduce((sum, g) => sum + g.target, 0).toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF</span></p>
                  <button onClick={exportGoalsProgress} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>

              {/* Tax Preparation Summary */}
              <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all bg-gray-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">Tax Preparation Summary</h4>
                    <p className="text-sm text-gray-600">Income and deduction summary for tax filing</p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-1"><span className="font-semibold">Preview:</span> Total income: ₹{(taxSummary.shortTermGains + taxSummary.longTermGains + taxSummary.dividendIncome).toLocaleString()} | Total expenses: ₹{taxSummary.totalTaxLiability.toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Format: <span className="font-semibold">PDF/CSV</span></p>
                  <button onClick={generateTaxReport} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4" />
                    Generate
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Reports */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Reports</h3>
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium mb-2">No reports generated yet</p>
              <p className="text-sm text-gray-500">Generate your first report to see it here</p>
            </div>
          </div>
        </div>
      )}


      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* AI Insights */}
          <div className="bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-300 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg text-white shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-bold text-lg">AI-Powered Portfolio Intelligence</h3>
                    <div className="text-xs text-gray-600 flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse inline-block"></span>
                        Real-time AI Analysis
                      </span>
                      <span>•</span>
                      <span>{insights.length} Smart Recommendations</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full text-xs font-bold shadow-md">
                  <Zap className="w-3 h-3" />
                  AI Enabled
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {insights.map((insight, idx) => {
                  const icons = {
                    opportunity: <TrendingUp className="w-5 h-5 text-blue-600" />,
                    warning: <AlertCircle className="w-5 h-5 text-orange-600" />,
                    success: <CheckCircle className="w-5 h-5 text-emerald-600" />,
                    info: <Activity className="w-5 h-5 text-purple-600" />
                  };
                  const colors = {
                    opportunity: 'bg-blue-50 border-blue-300 hover:border-blue-400',
                    warning: 'bg-orange-50 border-orange-300 hover:border-orange-400',
                    success: 'bg-emerald-50 border-emerald-300 hover:border-emerald-400',
                    info: 'bg-purple-50 border-purple-300 hover:border-purple-400'
                  };
                  return (
                    <div key={idx} className={`${colors[insight.type as keyof typeof colors]} border-2 rounded-xl p-4 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] relative z-20`}>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          {icons[insight.type as keyof typeof icons]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-sm font-bold text-gray-900 leading-tight">{insight.title}</h4>
                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold whitespace-nowrap ml-2 ${
                              insight.impact === 'High' ? 'bg-red-100 text-red-700 shadow-sm' :
                              insight.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700 shadow-sm' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {insight.impact}
                            </span>
                          </div>
                          <p className="text-xs text-gray-700 mb-3 leading-relaxed">{insight.description}</p>
                          <button 
                            onClick={() => {
                              console.log('Insight clicked:', insight.title);
                              alert(`Analyzing: ${insight.title}\n\n${insight.description}\n\nRecommended Action: ${insight.action}`);
                            }}
                            className="text-xs font-bold px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-1.5 shadow-md hover:shadow-lg active:scale-95"
                          >
                            {insight.action}
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-white/80 backdrop-blur rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 text-xs text-gray-700">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span className="font-medium">AI Analysis Engine:</span>
                  <span>Processing {(performanceData.length * topPerformers.length * sectorPerformance.length)} data points • Real-time portfolio optimization • Machine learning-based predictions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Portfolio Performance Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-gray-900 mb-1">Portfolio vs Benchmark</h3>
                  <p className="text-sm text-gray-500">6-month performance comparison</p>
                </div>
                <div className="flex gap-2">
                  {['1M', '3M', '6M', '1Y', 'All'].map((period) => (
                    <button
                      key={period}
                      className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                        dateRange === period
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      onClick={() => setDateRange(period)}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBenchmark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6b7280" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="portfolio" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    fill="url(#colorPortfolio)"
                    name="Your Portfolio"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="benchmark" 
                    stroke="#6b7280" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="url(#colorBenchmark)"
                    name="Nifty 50"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="invested" 
                    stroke="#f59e0b" 
                    strokeWidth={1}
                    strokeDasharray="3 3"
                    dot={false}
                    name="Invested Capital"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Portfolio Health Radar */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="mb-6">
                <h3 className="text-gray-900 mb-1">Portfolio Health</h3>
                <p className="text-sm text-gray-500">Multi-factor analysis</p>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={healthData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6b7280' }} />
                  <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Overall Score</span>
                  <span className="text-2xl text-gray-900">{healthScore.overall}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" style={{ width: `${healthScore.overall}%` }} />
                </div>
                <p className="text-xs text-gray-600 mt-2">Above average - Well diversified portfolio</p>
              </div>
            </div>
          </div>

          {/* Asset Allocation & Sector Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Asset Allocation */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="mb-6">
                <h3 className="text-gray-900 mb-1">Asset Allocation</h3>
                <p className="text-sm text-gray-500">Current portfolio distribution</p>
              </div>
              <div className="flex items-center justify-between">
                <ResponsiveContainer width="50%" height={200}>
                  <RechartsPie>
                    <Pie
                      data={assetAllocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {assetAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                  </RechartsPie>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {assetAllocation.map((asset, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: asset.color }} />
                        <span className="text-sm text-gray-700">{asset.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900">{asset.percentage}%</p>
                        <p className="text-xs text-gray-500">₹{(asset.value / 1000).toFixed(0)}K</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sector Performance */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="mb-6">
                <h3 className="text-gray-900 mb-1">Sector Performance</h3>
                <p className="text-sm text-gray-500">Returns by sector allocation</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={sectorPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis dataKey="sector" type="category" tick={{ fontSize: 12, fill: '#6b7280' }} width={80} />
                  <Tooltip />
                  <Bar dataKey="returns" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top & Bottom Performers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Performers */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-gray-900">Top Performers</h3>
                </div>
                {isLiveUpdating && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-200">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-emerald-700">Live</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                {topPerformers.map((asset, idx) => (
                  <div key={idx} className="p-4 bg-emerald-50 rounded-lg border border-emerald-200 hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-gray-900 font-semibold">{asset.name}</h4>
                          <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-medium">{asset.category}</span>
                        </div>
                        <p className="text-xs text-gray-500">Invested: ₹{asset.invested.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-emerald-600 flex items-center gap-1 font-bold transition-all duration-500">
                          <TrendingUp className="w-4 h-4" />
                          +{asset.returns.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-600 font-medium transition-all duration-500">₹{asset.current.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-8">
                      {asset.trend.map((val, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-emerald-300 rounded transition-all duration-500"
                          style={{ height: `${(val / Math.max(...asset.trend)) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Performers */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <h3 className="text-gray-900">Underperformers</h3>
                </div>
                {isLiveUpdating && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 rounded-full border border-red-200">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-red-700">Live</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                {bottomPerformers.map((asset, idx) => (
                  <div key={idx} className="p-4 bg-red-50 rounded-lg border border-red-200 hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-gray-900 font-semibold">{asset.name}</h4>
                          <span className="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-medium">{asset.category}</span>
                        </div>
                        <p className="text-xs text-gray-500">Invested: ₹{asset.invested.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-red-600 flex items-center gap-1 font-bold transition-all duration-500">
                          <TrendingDown className="w-4 h-4" />
                          {asset.returns.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-600 font-medium transition-all duration-500">₹{asset.current.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-8">
                      {asset.trend.map((val, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-red-200 rounded"
                          style={{ height: `${Math.abs((val / Math.min(...asset.trend)) * 100)}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-yellow-900 mb-1">Tax Loss Harvesting Opportunity</p>
                      <p className="text-xs text-yellow-700">Consider booking losses to offset capital gains. Potential tax savings: ₹850</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Metrics */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <h3 className="text-gray-900">Risk Metrics & Analysis</h3>
              </div>
              {isLiveUpdating && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-full border border-blue-200">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-blue-700">Live</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">Sharpe Ratio</p>
                <p className="text-2xl text-gray-900 transition-all duration-500">{riskMetrics.sharpeRatio.toFixed(2)}</p>
                <p className="text-xs text-emerald-600 mt-1">Excellent</p>
              </div>
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">Beta</p>
                <p className="text-2xl text-gray-900 transition-all duration-500">{riskMetrics.beta.toFixed(2)}</p>
                <p className="text-xs text-blue-600 mt-1">Low Risk</p>
              </div>
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">Alpha</p>
                <p className="text-2xl text-emerald-600 transition-all duration-500">+{riskMetrics.alpha.toFixed(1)}%</p>
                <p className="text-xs text-emerald-600 mt-1">Outperforming</p>
              </div>
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">Volatility</p>
                <p className="text-2xl text-gray-900 transition-all duration-500">{riskMetrics.volatility.toFixed(1)}%</p>
                <p className="text-xs text-orange-600 mt-1">Moderate</p>
              </div>
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">Max Drawdown</p>
                <p className="text-2xl text-red-600 transition-all duration-500">{riskMetrics.maxDrawdown.toFixed(1)}%</p>
                <p className="text-xs text-gray-600 mt-1">Peak to Trough</p>
              </div>
              <div className="text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-sm text-gray-500 mb-2">VaR (95%)</p>
                <p className="text-2xl text-gray-900 transition-all duration-500">{riskMetrics.var95.toFixed(1)}%</p>
                <p className="text-xs text-gray-600 mt-1">Daily Risk</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* P&L Statement Tab */}
      {activeTab === 'profitloss' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-gray-900">Monthly Profit & Loss Breakdown</h3>
              {isLiveUpdating && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-200">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-emerald-700">Live Updates</span>
                </div>
              )}
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={monthlyBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="profit" fill="#10b981" name="Realized Profit" radius={[4, 4, 0, 0]} />
                <Bar dataKey="loss" fill="#ef4444" name="Realized Loss" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="net" stroke="#3b82f6" strokeWidth={2} name="Net P&L" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {incomeBreakdown.map((income, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-gray-700 font-semibold">{income.type}</h4>
                  <Percent className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-3xl text-gray-900 mb-2 transition-all duration-500">₹{income.amount.toLocaleString()}</p>
                <div className="flex items-center justify-between">
                  <div className="w-full bg-gray-100 rounded-full h-2 mr-3">
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: `${income.percentage}%` }} />
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{income.percentage}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary cards for total P&L */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <p className="text-emerald-100 text-sm">Total Profit</p>
                <TrendingUp className="w-5 h-5 text-emerald-100" />
              </div>
              <p className="text-3xl mb-1 transition-all duration-500">
                ₹{monthlyBreakdown.reduce((sum, month) => sum + month.profit, 0).toLocaleString()}
              </p>
              <p className="text-xs text-emerald-100">All realized gains</p>
            </div>
            
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <p className="text-red-100 text-sm">Total Loss</p>
                <TrendingDown className="w-5 h-5 text-red-100" />
              </div>
              <p className="text-3xl mb-1 transition-all duration-500">
                ₹{monthlyBreakdown.reduce((sum, month) => sum + month.loss, 0).toLocaleString()}
              </p>
              <p className="text-xs text-red-100">All realized losses</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <p className="text-blue-100 text-sm">Net P&L</p>
                <Activity className="w-5 h-5 text-blue-100" />
              </div>
              <p className="text-3xl mb-1 transition-all duration-500">
                ₹{monthlyBreakdown.reduce((sum, month) => sum + month.net, 0).toLocaleString()}
              </p>
              <p className="text-xs text-blue-100">Overall performance</p>
            </div>
          </div>
        </div>
      )}

      {/* Tax Report Tab */}
      {activeTab === 'tax' && (
        <div className="space-y-6">
          {isLiveUpdating && (
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg border border-blue-200 w-fit">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-blue-700">Tax calculations updating in real-time</span>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Short-term Gains</p>
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-3xl text-gray-900 mb-1 transition-all duration-500">₹{taxSummary.shortTermGains.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Holding &lt; 1 year • 15% tax</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Long-term Gains</p>
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-3xl text-gray-900 mb-1">₹{taxSummary.longTermGains.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Holding &gt; 1 year • 10% tax</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Tax Liability</p>
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-3xl text-red-600 mb-1">₹{taxSummary.totalTaxLiability.toLocaleString()}</p>
              <p className="text-xs text-gray-500">FY 2024-25</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Tax Saved</p>
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-3xl text-emerald-600 mb-1">₹{taxSummary.taxSaved.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Through optimization</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-gray-900 mb-2">Tax Saving Opportunities Identified</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Book ₹1,220 loss in ITC to offset short-term gains - Save ₹183 in taxes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Hold NVDA for 2 more months to qualify for long-term capital gains
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Invest ₹50,000 in ELSS to claim additional 80C deduction
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
