import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, Users, Mail, Lock, ArrowRight, Briefcase, Sparkles, Shield, BarChart3, UserCircle, Eye, EyeOff, CheckCircle } from 'lucide-react';

export function Login() {
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState<'investor' | 'advisor'>('investor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password, activeTab);
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (type: 'investor' | 'advisor') => {
    if (type === 'investor') {
      setEmail('investor@moneymitra.com');
      setPassword('investor123');
    } else {
      setEmail('advisor@moneymitra.com');
      setPassword('advisor123');
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Branding & Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl opacity-20"></div>
        
        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-white">Dhan Rakshak</h1>
              <p className="text-sm text-gray-400">Smart Investment Platform</p>
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-6">
            <h2 className="text-3xl text-white mb-8 leading-tight">
              Your trusted partner<br />in financial growth
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Real-time Portfolio Tracking</h3>
                  <p className="text-sm text-gray-400">Monitor your investments with live market data and instant updates</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white mb-1">AI-Powered Recommendations</h3>
                  <p className="text-sm text-gray-400">Get personalized investment advice based on your risk profile</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Paper Trading Practice</h3>
                  <p className="text-sm text-gray-400">Learn and practice trading strategies risk-free with virtual money</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Budget & Goal Planning</h3>
                  <p className="text-sm text-gray-400">Set savings goals and track expenses with intelligent insights</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-sm text-gray-400">
            Trusted by over 10,000+ students and first-time earners
          </p>
          <div className="flex items-center gap-8 mt-4">
            <div>
              <p className="text-2xl text-white">₹12Cr+</p>
              <p className="text-xs text-gray-400">Assets Managed</p>
            </div>
            <div>
              <p className="text-2xl text-white">10K+</p>
              <p className="text-xs text-gray-400">Active Users</p>
            </div>
            <div>
              <p className="text-2xl text-white">4.8/5</p>
              <p className="text-xs text-gray-400">User Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl text-gray-900">Dhan Rakshak</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          {/* Tab Selector */}
          <div className="bg-gray-100 rounded-xl p-1 mb-8 flex gap-1">
            <button
              onClick={() => {
                setActiveTab('investor');
                setEmail('');
                setPassword('');
                setError('');
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'investor'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserCircle className="w-5 h-5" />
              <span className="font-medium">Investor</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('advisor');
                setEmail('');
                setPassword('');
                setError('');
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
                activeTab === 'advisor'
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span className="font-medium">Advisor</span>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm text-gray-700 mb-2 block font-medium">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-700 mb-2 block font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-12 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-gray-900 hover:text-gray-700 font-medium">
                Forgot password?
              </button>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl text-white font-medium transition-all flex items-center justify-center gap-2 shadow-lg ${
                activeTab === 'investor'
                  ? 'bg-gray-900 hover:bg-gray-800'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'}`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to {activeTab === 'investor' ? 'Investor' : 'Advisor'} Portal
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Demo Button */}
            <button
              type="button"
              onClick={() => fillDemoCredentials(activeTab)}
              className={`w-full py-3 rounded-xl font-medium transition-all border-2 ${
                activeTab === 'investor'
                  ? 'border-gray-900 text-gray-900 hover:bg-gray-50'
                  : 'border-purple-600 text-purple-600 hover:bg-purple-50'
              }`}
            >
              Try Demo Account
            </button>
          </form>

          {/* Features Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <BarChart3 className={`w-6 h-6 mb-2 ${activeTab === 'investor' ? 'text-gray-900' : 'text-purple-600'}`} />
              <p className="text-xs text-gray-600 mb-1">Live tracking</p>
              <p className="text-sm text-gray-900 font-medium">Real-time data</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <Shield className={`w-6 h-6 mb-2 ${activeTab === 'investor' ? 'text-gray-900' : 'text-purple-600'}`} />
              <p className="text-xs text-gray-600 mb-1">Secure</p>
              <p className="text-sm text-gray-900 font-medium">Bank-level security</p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button className={`font-medium ${activeTab === 'investor' ? 'text-gray-900' : 'text-purple-600'} hover:underline`}>
                Sign up for free
              </button>
            </p>
            <p className="text-xs text-gray-500 mt-4">
              © 2024 Dhan Rakshak. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}