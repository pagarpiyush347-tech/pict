import { useState } from 'react';
import { Calculator, TrendingUp, PiggyBank, Target, Wallet, Info, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

type CalculatorType = 'sip' | 'lumpsum' | 'compound' | 'goal';

export function InvestmentCalculators() {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType>('sip');

  const calculators = [
    { id: 'sip' as CalculatorType, icon: TrendingUp, label: 'SIP Calculator', description: 'Plan your monthly investments' },
    { id: 'lumpsum' as CalculatorType, icon: Wallet, label: 'Lumpsum Calculator', description: 'One-time investment growth' },
    { id: 'compound' as CalculatorType, icon: PiggyBank, label: 'Compound Interest', description: 'See the magic of compounding' },
    { id: 'goal' as CalculatorType, icon: Target, label: 'Goal Planning', description: 'Plan for your financial goals' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white">Investment Calculators</h1>
            <p className="text-gray-300 text-sm">Smart tools to plan your financial future</p>
          </div>
        </div>
      </div>

      {/* Calculator Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {calculators.map((calc) => {
          const Icon = calc.icon;
          const isActive = activeCalculator === calc.id;
          return (
            <button
              key={calc.id}
              onClick={() => setActiveCalculator(calc.id)}
              className={`p-5 rounded-xl border-2 text-left transition-all ${
                isActive
                  ? 'border-gray-900 bg-gray-900 text-white shadow-lg'
                  : 'border-gray-200 bg-white text-gray-900 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <Icon className={`w-8 h-8 mb-3 ${isActive ? 'text-white' : 'text-gray-900'}`} />
              <h3 className={`mb-1 ${isActive ? 'text-white' : 'text-gray-900'}`}>{calc.label}</h3>
              <p className={`text-sm ${isActive ? 'text-gray-300' : 'text-gray-600'}`}>{calc.description}</p>
            </button>
          );
        })}
      </div>

      {/* Calculator Content */}
      {activeCalculator === 'sip' && <SIPCalculator />}
      {activeCalculator === 'lumpsum' && <LumpsumCalculator />}
      {activeCalculator === 'compound' && <CompoundInterestCalculator />}
      {activeCalculator === 'goal' && <GoalPlanningCalculator />}
    </div>
  );
}

function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);
  const [stepUpPercentage, setStepUpPercentage] = useState(10);
  const [inflationRate, setInflationRate] = useState(6);
  const [enableStepUp, setEnableStepUp] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate Regular SIP
  const monthlyRate = expectedReturn / 12 / 100;
  const months = timePeriod * 12;
  
  let totalInvestment = 0;
  let futureValue = 0;
  
  if (enableStepUp) {
    // Step-up SIP calculation
    let currentSIP = monthlyInvestment;
    let cumulativeValue = 0;
    
    for (let year = 1; year <= timePeriod; year++) {
      for (let month = 1; month <= 12; month++) {
        totalInvestment += currentSIP;
        cumulativeValue = (cumulativeValue + currentSIP) * (1 + monthlyRate);
      }
      futureValue = cumulativeValue;
      currentSIP = currentSIP * (1 + stepUpPercentage / 100); // Annual step-up
    }
  } else {
    // Regular SIP calculation
    totalInvestment = monthlyInvestment * timePeriod * 12;
    futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  }
  
  const estimatedReturns = futureValue - totalInvestment;
  const absoluteReturns = (estimatedReturns / totalInvestment) * 100;
  const cagr = (Math.pow(futureValue / totalInvestment, 1 / timePeriod) - 1) * 100;
  
  // Inflation-adjusted value
  const realValue = futureValue / Math.pow(1 + inflationRate / 100, timePeriod);
  const purchasingPower = (realValue / futureValue) * 100;

  // Generate chart data
  const chartData = [];
  if (enableStepUp) {
    let currentSIP = monthlyInvestment;
    let cumulativeInvested = 0;
    let cumulativeValue = 0;
    
    for (let year = 1; year <= timePeriod; year++) {
      for (let month = 1; month <= 12; month++) {
        cumulativeInvested += currentSIP;
        cumulativeValue = (cumulativeValue + currentSIP) * (1 + monthlyRate);
      }
      
      const inflationAdjusted = cumulativeValue / Math.pow(1 + inflationRate / 100, year);
      
      chartData.push({
        year: `Year ${year}`,
        invested: Math.round(cumulativeInvested),
        returns: Math.round(cumulativeValue - cumulativeInvested),
        total: Math.round(cumulativeValue),
        realValue: Math.round(inflationAdjusted),
        sipAmount: Math.round(currentSIP),
      });
      
      currentSIP = currentSIP * (1 + stepUpPercentage / 100);
    }
  } else {
    for (let year = 1; year <= timePeriod; year++) {
      const m = year * 12;
      const fv = monthlyInvestment * (((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate) * (1 + monthlyRate));
      const invested = monthlyInvestment * m;
      const inflationAdjusted = fv / Math.pow(1 + inflationRate / 100, year);
      
      chartData.push({
        year: `Year ${year}`,
        invested: Math.round(invested),
        returns: Math.round(fv - invested),
        total: Math.round(fv),
        realValue: Math.round(inflationAdjusted),
        sipAmount: monthlyInvestment,
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Step-up SIP Toggle */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Step-up SIP</h3>
              <p className="text-sm text-gray-600">Increase your SIP annually to maximize returns</p>
            </div>
          </div>
          <button
            onClick={() => setEnableStepUp(!enableStepUp)}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              enableStepUp ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                enableStepUp ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        {enableStepUp && (
          <div className="mt-4 pt-4 border-t border-blue-200">
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-700">Annual Step-up Rate</label>
              <span className="text-sm text-gray-900 font-semibold">{stepUpPercentage}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={stepUpPercentage}
              onChange={(e) => setStepUpPercentage(Number(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5%</span>
              <span>30%</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gray-900" />
              <h2 className="text-gray-900">Advanced SIP Calculator</h2>
            </div>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced
            </button>
          </div>

          <div className="space-y-6">
            {/* Monthly Investment */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-700">Monthly Investment</label>
                <span className="text-gray-900 font-semibold">₹{monthlyInvestment.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹500</span>
                <span>₹50,000</span>
              </div>
            </div>

            {/* Expected Return Rate */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-700">Expected Return Rate (p.a.)</label>
                <span className="text-gray-900 font-semibold">{expectedReturn}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="0.5"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1%</span>
                <span>30%</span>
              </div>
            </div>

            {/* Time Period */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-gray-700">Time Period</label>
                <span className="text-gray-900 font-semibold">{timePeriod} years</span>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={timePeriod}
                onChange={(e) => setTimePeriod(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1 year</span>
                <span>40 years</span>
              </div>
            </div>

            {/* Advanced Options */}
            {showAdvanced && (
              <div className="pt-4 border-t border-gray-200 space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-gray-700">Inflation Rate (p.a.)</label>
                    <span className="text-gray-900 font-semibold">{inflationRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="10"
                    step="0.5"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>2%</span>
                    <span>10%</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Summary */}
          <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Investment</span>
              <span className="text-gray-900 font-semibold">₹{Math.round(totalInvestment).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Estimated Returns</span>
              <span className="text-green-600 font-semibold">₹{Math.round(estimatedReturns).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Absolute Returns</span>
              <span className="text-blue-600 font-semibold">{absoluteReturns.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <span className="text-gray-900 font-semibold">Total Value</span>
              <span className="text-2xl text-gray-900 font-bold">₹{Math.round(futureValue).toLocaleString('en-IN')}</span>
            </div>
            {showAdvanced && (
              <>
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <span className="text-gray-600">CAGR</span>
                  <span className="text-purple-600 font-semibold">{cagr.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Real Value (Inflation Adj.)</span>
                  <span className="text-orange-600 font-semibold">₹{Math.round(realValue).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Purchasing Power</span>
                  <span className="text-gray-700 font-semibold">{purchasingPower.toFixed(1)}%</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex gap-2">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 mb-2">
                  {enableStepUp ? (
                    <>
                      <span className="font-semibold">Step-up Power:</span> By increasing your SIP by {stepUpPercentage}% annually,
                      you'll invest ₹{Math.round(totalInvestment).toLocaleString('en-IN')} and get 
                      <span className="font-semibold"> ₹{(futureValue / 100000).toFixed(1)} lakhs</span> in {timePeriod} years!
                    </>
                  ) : (
                    <>
                      Starting small is okay! Even ₹{monthlyInvestment.toLocaleString('en-IN')} per month can grow to 
                      <span className="font-semibold"> ₹{(futureValue / 100000).toFixed(1)} lakhs</span> in {timePeriod} years.
                    </>
                  )}
                </p>
                {showAdvanced && (
                  <p className="text-xs text-blue-800">
                    After adjusting for {inflationRate}% inflation, your real purchasing power will be ₹{(realValue / 100000).toFixed(1)}L
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

      {/* Chart Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-gray-900 mb-6">Growth Projection</h3>
        
        {/* Visual Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-900 mb-1">Invested Amount</p>
            <p className="text-2xl text-blue-900 font-bold">₹{(totalInvestment / 100000).toFixed(1)}L</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <p className="text-sm text-green-900 mb-1">Expected Returns</p>
            <p className="text-2xl text-green-900 font-bold">₹{(estimatedReturns / 100000).toFixed(1)}L</p>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              {showAdvanced && (
                <linearGradient id="colorRealValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              )}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: 'none', 
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value: any) => [`₹${(value / 100000).toFixed(2)}L`, '']}
            />
            <Area 
              type="monotone" 
              dataKey="invested" 
              stackId="1"
              stroke="#3b82f6" 
              fill="url(#colorInvested)" 
              name="Invested"
            />
            <Area 
              type="monotone" 
              dataKey="returns" 
              stackId="1"
              stroke="#10b981" 
              fill="url(#colorReturns)" 
              name="Returns"
            />
            {showAdvanced && (
              <Line
                type="monotone"
                dataKey="realValue"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
                name="Real Value"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>

        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Invested</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Returns</span>
          </div>
          {showAdvanced && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Real Value</span>
            </div>
          )}
        </div>

        {/* Year-wise Breakdown */}
        {enableStepUp && (
          <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-sm font-semibold text-purple-900 mb-3">Step-up SIP Breakdown:</p>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {chartData.slice(0, 5).map((data, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-purple-800">{data.year}</span>
                  <span className="text-purple-700">Monthly: ₹{data.sipAmount.toLocaleString('en-IN')}</span>
                  <span className="text-purple-900 font-semibold">Value: ₹{(data.total / 100000).toFixed(2)}L</span>
                </div>
              ))}
              {chartData.length > 5 && (
                <p className="text-xs text-purple-600 text-center pt-2">...and {chartData.length - 5} more years</p>
              )}
            </div>
          </div>
        )}

        {/* Comparison Box */}
        {enableStepUp && (
          <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <p className="text-sm font-semibold text-green-900 mb-2">Step-up vs Regular SIP:</p>
            <div className="space-y-1 text-xs text-green-800">
              <div className="flex justify-between">
                <span>Regular SIP (₹{monthlyInvestment.toLocaleString('en-IN')}/month):</span>
                <span className="font-semibold">₹{((monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))) / 100000).toFixed(1)}L</span>
              </div>
              <div className="flex justify-between">
                <span>Step-up SIP ({stepUpPercentage}% annual increase):</span>
                <span className="font-semibold text-green-600">₹{(futureValue / 100000).toFixed(1)}L</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-green-300">
                <span className="font-semibold">Extra Wealth Created:</span>
                <span className="font-bold text-green-700">₹{((futureValue - (monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)))) / 100000).toFixed(1)}L</span>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

function LumpsumCalculator() {
  const [totalInvestment, setTotalInvestment] = useState(100000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const futureValue = totalInvestment * Math.pow(1 + expectedReturn / 100, timePeriod);
  const estimatedReturns = futureValue - totalInvestment;

  // Generate chart data
  const chartData = [];
  for (let year = 0; year <= timePeriod; year++) {
    const fv = totalInvestment * Math.pow(1 + expectedReturn / 100, year);
    chartData.push({
      year: year === 0 ? 'Now' : `Year ${year}`,
      value: Math.round(fv),
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Wallet className="w-5 h-5 text-gray-900" />
          <h2 className="text-gray-900">Lumpsum Calculator</h2>
        </div>

        <div className="space-y-6">
          {/* Total Investment */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Total Investment</label>
              <span className="text-gray-900">₹{totalInvestment.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="10000"
              value={totalInvestment}
              onChange={(e) => setTotalInvestment(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹10,000</span>
              <span>₹10,00,000</span>
            </div>
          </div>

          {/* Expected Return Rate */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Expected Return Rate (p.a.)</label>
              <span className="text-gray-900">{expectedReturn}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1%</span>
              <span>30%</span>
            </div>
          </div>

          {/* Time Period */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Time Period</label>
              <span className="text-gray-900">{timePeriod} years</span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              step="1"
              value={timePeriod}
              onChange={(e) => setTimePeriod(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 year</span>
              <span>40 years</span>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Total Investment</span>
            <span className="text-gray-900">₹{totalInvestment.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Estimated Returns</span>
            <span className="text-green-600">₹{Math.round(estimatedReturns).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-gray-200">
            <span className="text-gray-900">Total Value</span>
            <span className="text-gray-900">₹{Math.round(futureValue).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-100">
          <div className="flex gap-2">
            <Info className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-purple-900">
                Your one-time investment of ₹{(totalInvestment / 100000).toFixed(1)}L can grow to 
                <span className="font-semibold"> ₹{(futureValue / 100000).toFixed(1)}L</span> in {timePeriod} years!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-gray-900 mb-6">Investment Growth</h3>

        {/* Visual Summary */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
            <p className="text-sm text-purple-900 mb-1">Initial Investment</p>
            <p className="text-2xl text-purple-900">₹{(totalInvestment / 100000).toFixed(1)}L</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <p className="text-sm text-green-900 mb-1">Final Value</p>
            <p className="text-2xl text-green-900">₹{(futureValue / 100000).toFixed(1)}L</p>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorLumpsum" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: 'none', 
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value: any) => [`₹${(value / 100000).toFixed(2)}L`, 'Value']}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorLumpsum)" 
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Growth Rate:</span> Your money multiplies 
            <span className="text-green-600 font-semibold"> {(futureValue / totalInvestment).toFixed(2)}x</span> in {timePeriod} years
          </p>
        </div>
      </div>
    </div>
  );
}

function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(50000);
  const [rate, setRate] = useState(8);
  const [time, setTime] = useState(5);
  const [frequency, setFrequency] = useState(12); // Monthly

  const amount = principal * Math.pow(1 + rate / (frequency * 100), frequency * time);
  const compoundInterest = amount - principal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <PiggyBank className="w-5 h-5 text-gray-900" />
          <h2 className="text-gray-900">Compound Interest Calculator</h2>
        </div>

        <div className="space-y-6">
          {/* Principal Amount */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Principal Amount</label>
              <span className="text-gray-900">₹{principal.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="1000"
              max="500000"
              step="1000"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹1,000</span>
              <span>₹5,00,000</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Interest Rate (p.a.)</label>
              <span className="text-gray-900">{rate}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1%</span>
              <span>20%</span>
            </div>
          </div>

          {/* Time Period */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Time Period</label>
              <span className="text-gray-900">{time} years</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={time}
              onChange={(e) => setTime(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 year</span>
              <span>30 years</span>
            </div>
          </div>

          {/* Compounding Frequency */}
          <div>
            <label className="text-gray-700 mb-2 block">Compounding Frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white text-gray-900"
            >
              <option value={1}>Yearly</option>
              <option value={2}>Half-Yearly</option>
              <option value={4}>Quarterly</option>
              <option value={12}>Monthly</option>
              <option value={365}>Daily</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Principal Amount</span>
            <span className="text-gray-900">₹{principal.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Compound Interest</span>
            <span className="text-green-600">₹{Math.round(compoundInterest).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-gray-200">
            <span className="text-gray-900">Total Amount</span>
            <span className="text-gray-900">₹{Math.round(amount).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
          <div className="flex gap-2">
            <Info className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-green-900">
                <span className="font-semibold">The Power of Compounding:</span> Your ₹{(principal / 1000).toFixed(0)}K earns 
                <span className="font-semibold"> ₹{(compoundInterest / 1000).toFixed(0)}K</span> in interest over {time} years!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Information Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-gray-900 mb-4">Understanding Compound Interest</h3>

        <div className="space-y-4">
          {/* Simple vs Compound Comparison */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-900 mb-3">Simple Interest vs Compound Interest</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">Simple Interest:</span>
                <span className="text-sm font-semibold text-blue-900">
                  ₹{Math.round(principal + (principal * rate * time) / 100).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">Compound Interest:</span>
                <span className="text-sm font-semibold text-blue-900">
                  ₹{Math.round(amount).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="pt-2 border-t border-blue-200">
                <div className="flex justify-between">
                  <span className="text-sm text-blue-800">Extra Earnings:</span>
                  <span className="text-sm font-semibold text-green-600">
                    ₹{Math.round(amount - (principal + (principal * rate * time) / 100)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Formula Explanation */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-900 mb-2">Formula Used:</p>
            <div className="bg-white p-3 rounded border border-gray-200 font-mono text-sm text-gray-700">
              A = P(1 + r/n)^(nt)
            </div>
            <div className="mt-3 space-y-1 text-sm text-gray-600">
              <p>• A = Final Amount</p>
              <p>• P = Principal (₹{principal.toLocaleString('en-IN')})</p>
              <p>• r = Annual Rate ({rate}%)</p>
              <p>• n = Compounding Frequency ({frequency})</p>
              <p>• t = Time Period ({time} years)</p>
            </div>
          </div>

          {/* Key Insights */}
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
            <p className="text-yellow-900 mb-2">💡 Key Insights:</p>
            <ul className="space-y-1 text-sm text-yellow-800">
              <li>• More frequent compounding = Higher returns</li>
              <li>• Start early to maximize compound growth</li>
              <li>• Small differences in rate matter over time</li>
              <li>• Patience is the key to wealth building</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoalPlanningCalculator() {
  const [goalAmount, setGoalAmount] = useState(500000);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [timePeriod, setTimePeriod] = useState(5);
  const [expectedReturn, setExpectedReturn] = useState(12);

  const remainingAmount = goalAmount - currentSavings;
  const monthlyRate = expectedReturn / 12 / 100;
  const months = timePeriod * 12;
  
  // Calculate required monthly SIP
  const requiredMonthlySIP = remainingAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  
  // Future value of current savings
  const futureValueOfSavings = currentSavings * Math.pow(1 + expectedReturn / 100, timePeriod);
  
  const totalInvestmentNeeded = requiredMonthlySIP * months;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Target className="w-5 h-5 text-gray-900" />
          <h2 className="text-gray-900">Goal Planning Calculator</h2>
        </div>

        <div className="space-y-6">
          {/* Goal Amount */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Target Goal Amount</label>
              <span className="text-gray-900">₹{goalAmount.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="5000000"
              step="50000"
              value={goalAmount}
              onChange={(e) => setGoalAmount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹50,000</span>
              <span>₹50,00,000</span>
            </div>
          </div>

          {/* Current Savings */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Current Savings</label>
              <span className="text-gray-900">₹{currentSavings.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max={goalAmount}
              step="10000"
              value={currentSavings}
              onChange={(e) => setCurrentSavings(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹0</span>
              <span>₹{(goalAmount / 100000).toFixed(0)}L</span>
            </div>
          </div>

          {/* Time Period */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Time to Achieve Goal</label>
              <span className="text-gray-900">{timePeriod} years</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={timePeriod}
              onChange={(e) => setTimePeriod(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 year</span>
              <span>20 years</span>
            </div>
          </div>

          {/* Expected Return */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-700">Expected Return Rate (p.a.)</label>
              <span className="text-gray-900">{expectedReturn}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1%</span>
              <span>25%</span>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Goal Amount</span>
            <span className="text-gray-900">₹{goalAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Current Savings</span>
            <span className="text-gray-900">₹{currentSavings.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Savings Will Grow To</span>
            <span className="text-blue-600">₹{Math.round(futureValueOfSavings).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-gray-200">
            <span className="text-gray-900">Monthly SIP Required</span>
            <span className="text-gray-900">₹{Math.round(requiredMonthlySIP).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100">
          <div className="flex gap-2">
            <Target className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-orange-900">
                <span className="font-semibold">Your Action Plan:</span> Invest 
                <span className="font-semibold"> ₹{Math.round(requiredMonthlySIP).toLocaleString('en-IN')}</span> monthly 
                for {timePeriod} years to reach your goal!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Breakdown Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-gray-900 mb-6">Goal Breakdown</h3>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-700">Current Progress</span>
            <span className="text-sm text-gray-900">{((currentSavings / goalAmount) * 100).toFixed(1)}%</span>
          </div>
          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
              style={{ width: `${Math.min((currentSavings / goalAmount) * 100, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Popular Goals */}
        <div className="space-y-3 mb-6">
          <p className="text-sm text-gray-700">Popular Student Goals:</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setGoalAmount(100000)}
              className="p-3 bg-blue-50 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors text-left"
            >
              <p className="text-xs text-blue-800 mb-1">New Laptop</p>
              <p className="text-sm font-semibold text-blue-900">₹1,00,000</p>
            </button>
            <button
              onClick={() => setGoalAmount(150000)}
              className="p-3 bg-purple-50 rounded-lg border border-purple-100 hover:bg-purple-100 transition-colors text-left"
            >
              <p className="text-xs text-purple-800 mb-1">Dream Trip</p>
              <p className="text-sm font-semibold text-purple-900">₹1,50,000</p>
            </button>
            <button
              onClick={() => setGoalAmount(300000)}
              className="p-3 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition-colors text-left"
            >
              <p className="text-xs text-green-800 mb-1">Emergency Fund</p>
              <p className="text-sm font-semibold text-green-900">₹3,00,000</p>
            </button>
            <button
              onClick={() => setGoalAmount(500000)}
              className="p-3 bg-orange-50 rounded-lg border border-orange-100 hover:bg-orange-100 transition-colors text-left"
            >
              <p className="text-xs text-orange-800 mb-1">Higher Studies</p>
              <p className="text-sm font-semibold text-orange-900">₹5,00,000</p>
            </button>
          </div>
        </div>

        {/* Investment Summary Cards */}
        <div className="space-y-3">
          <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700">Total Investment Needed</span>
              <ArrowRight className="w-4 h-4 text-gray-500" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">
              ₹{Math.round(totalInvestmentNeeded).toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-600">Over {timePeriod} years through monthly SIP</p>
          </div>

          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700">Expected Growth</span>
              <ArrowRight className="w-4 h-4 text-gray-500" />
            </div>
            <p className="text-2xl text-green-900 mb-1">
              ₹{Math.round(goalAmount - totalInvestmentNeeded - currentSavings + futureValueOfSavings - currentSavings).toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-600">Returns from your investments</p>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
          <p className="text-yellow-900 mb-2">💡 Pro Tips:</p>
          <ul className="space-y-1 text-sm text-yellow-800">
            <li>• Start investing now, even with small amounts</li>
            <li>• Review and adjust your SIP every 6 months</li>
            <li>• Invest windfalls (bonuses, gifts) to reach faster</li>
            <li>• Stay disciplined with your monthly SIP</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
