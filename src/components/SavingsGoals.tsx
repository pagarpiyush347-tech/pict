import React, { useState, useEffect } from 'react';
import { Target, Plus, Calendar, IndianRupee, Laptop, Plane, Shield, Bike, Smartphone, GraduationCap, Home, Gift, TrendingUp, X, Trash2, PartyPopper, Check, Trophy, Zap, Award, Star, Flame, Medal, Crown, Sparkles } from 'lucide-react';

interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  icon: string;
  color: string;
  createdAt?: string;
  lastContribution?: string;
  streak?: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

interface Milestone {
  percentage: number;
  message: string;
  emoji: string;
}

const categoryOptions = [
  { value: 'laptop', label: 'Laptop', icon: Laptop, color: 'blue' },
  { value: 'trip', label: 'Trip/Vacation', icon: Plane, color: 'sky' },
  { value: 'emergency', label: 'Emergency Fund', icon: Shield, color: 'red' },
  { value: 'bike', label: 'Bike/Vehicle', icon: Bike, color: 'orange' },
  { value: 'phone', label: 'Phone/Gadget', icon: Smartphone, color: 'purple' },
  { value: 'education', label: 'Education/Course', icon: GraduationCap, color: 'indigo' },
  { value: 'home', label: 'Home/Rent', icon: Home, color: 'green' },
  { value: 'gift', label: 'Gift', icon: Gift, color: 'pink' },
  { value: 'investment', label: 'Investment', icon: TrendingUp, color: 'emerald' },
];

export function SavingsGoals() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      name: 'MacBook Pro',
      targetAmount: 120000,
      currentAmount: 45000,
      deadline: '2025-08-15',
      category: 'laptop',
      icon: 'Laptop',
      color: 'blue',
      createdAt: '2024-01-15',
      lastContribution: new Date().toISOString().split('T')[0],
      streak: 7
    },
    {
      id: '2',
      name: 'Goa Trip',
      targetAmount: 25000,
      currentAmount: 18500,
      deadline: '2025-06-01',
      category: 'trip',
      icon: 'Plane',
      color: 'sky',
      createdAt: '2024-02-01',
      lastContribution: new Date().toISOString().split('T')[0],
      streak: 12
    },
    {
      id: '3',
      name: 'Emergency Fund',
      targetAmount: 50000,
      currentAmount: 22000,
      deadline: '2025-12-31',
      category: 'emergency',
      icon: 'Shield',
      color: 'red',
      createdAt: '2024-01-10',
      lastContribution: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      streak: 15
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [addAmount, setAddAmount] = useState('');
  const [celebratingGoal, setCelebratingGoal] = useState<string | null>(null);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
  const [milestoneReached, setMilestoneReached] = useState<{ goal: Goal; milestone: Milestone } | null>(null);

  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    deadline: '',
    category: 'laptop'
  });

  // Achievements system
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: '1', name: 'First Step', description: 'Create your first goal', icon: Target, unlocked: true, unlockedAt: '2024-01-15', color: 'blue' },
    { id: '2', name: 'Goal Getter', description: 'Complete your first goal', icon: Trophy, unlocked: false, color: 'yellow' },
    { id: '3', name: 'Consistent Saver', description: 'Maintain 7-day streak', icon: Flame, unlocked: true, unlockedAt: '2024-02-10', color: 'orange' },
    { id: '4', name: 'High Achiever', description: 'Have 3 active goals', icon: Star, unlocked: true, unlockedAt: '2024-02-01', color: 'purple' },
    { id: '5', name: 'Money Master', description: 'Save ₹50,000 total', icon: Crown, unlocked: true, unlockedAt: '2024-03-15', color: 'gold' },
    { id: '6', name: 'Speed Demon', description: 'Complete a goal before deadline', icon: Zap, unlocked: false, color: 'cyan' },
    { id: '7', name: 'Dedication', description: 'Maintain 30-day streak', icon: Medal, unlocked: false, color: 'red' },
    { id: '8', name: 'Dream Chaser', description: 'Save ₹1,00,000 total', icon: Sparkles, unlocked: false, color: 'pink' },
  ]);

  // Milestones
  const milestones: Milestone[] = [
    { percentage: 25, message: 'Quarter way there!', emoji: '🎯' },
    { percentage: 50, message: 'Halfway to your dream!', emoji: '🔥' },
    { percentage: 75, message: 'Almost there, champion!', emoji: '⚡' },
    { percentage: 100, message: 'Goal Smashed!', emoji: '🎉' },
  ];

  // Motivational quotes
  const motivationalQuotes = [
    "Every rupee saved is a step closer to your dream! 💪",
    "Small progress is still progress. Keep going! 🚀",
    "Your future self will thank you! 🌟",
    "Consistency is key. You're doing amazing! ⭐",
    "Dream big, save bigger! 💎",
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Confetti effect
  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const calculateMonthlyRequired = (current: number, target: number, deadline: string) => {
    const today = new Date();
    const endDate = new Date(deadline);
    const monthsLeft = Math.max((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30), 0);
    
    if (monthsLeft === 0) return 0;
    
    const remaining = target - current;
    return remaining / monthsLeft;
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const endDate = new Date(deadline);
    const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysLeft;
  };

  const checkAchievements = (updatedGoals: Goal[]) => {
    const completedGoals = updatedGoals.filter(g => calculateProgress(g.currentAmount, g.targetAmount) >= 100);
    const totalSaved = updatedGoals.reduce((sum, g) => sum + g.currentAmount, 0);
    const maxStreak = Math.max(...updatedGoals.map(g => g.streak || 0), 0);

    // Goal Getter achievement
    if (completedGoals.length >= 1 && !achievements[1].unlocked) {
      unlockAchievement('2');
    }

    // Money Master achievement
    if (totalSaved >= 50000 && !achievements[4].unlocked) {
      unlockAchievement('5');
    }

    // Dream Chaser achievement
    if (totalSaved >= 100000 && !achievements[7].unlocked) {
      unlockAchievement('8');
    }

    // Dedication achievement
    if (maxStreak >= 30 && !achievements[6].unlocked) {
      unlockAchievement('7');
    }
  };

  const unlockAchievement = (id: string) => {
    const achievement = achievements.find(a => a.id === id);
    if (achievement && !achievement.unlocked) {
      const updated = achievements.map(a => 
        a.id === id ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
      );
      setAchievements(updated);
      setUnlockedAchievement({ ...achievement, unlocked: true, unlockedAt: new Date().toISOString() });
      setShowConfetti(true);
      setTimeout(() => setUnlockedAchievement(null), 4000);
    }
  };

  const checkMilestone = (goal: Goal, oldProgress: number, newProgress: number) => {
    for (const milestone of milestones) {
      if (oldProgress < milestone.percentage && newProgress >= milestone.percentage) {
        setMilestoneReached({ goal, milestone });
        setShowConfetti(true);
        setTimeout(() => setMilestoneReached(null), 3000);
        break;
      }
    }
  };

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount || !newGoal.deadline) return;

    const category = categoryOptions.find(c => c.value === newGoal.category);
    
    const goal: Goal = {
      id: Date.now().toString(),
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: 0,
      deadline: newGoal.deadline,
      category: newGoal.category,
      icon: category?.label || 'Target',
      color: category?.color || 'gray',
      createdAt: new Date().toISOString(),
      lastContribution: new Date().toISOString().split('T')[0],
      streak: 0
    };

    const updatedGoals = [...goals, goal];
    setGoals(updatedGoals);
    checkAchievements(updatedGoals);
    setShowAddModal(false);
    setNewGoal({ name: '', targetAmount: '', deadline: '', category: 'laptop' });
  };

  const handleAddMoney = () => {
    if (!selectedGoal || !addAmount) return;

    const amount = parseFloat(addAmount);
    const oldProgress = calculateProgress(selectedGoal.currentAmount, selectedGoal.targetAmount);
    
    const updatedGoals = goals.map(g => {
      if (g.id === selectedGoal.id) {
        const newAmount = g.currentAmount + amount;
        const newProgress = calculateProgress(newAmount, g.targetAmount);
        
        // Update streak
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        let newStreak = g.streak || 0;
        
        if (g.lastContribution === yesterday || !g.lastContribution) {
          newStreak++;
        } else if (g.lastContribution !== today) {
          newStreak = 1;
        }
        
        // Check milestone
        checkMilestone(g, oldProgress, newProgress);
        
        // Check if goal is completed
        if (newAmount >= g.targetAmount) {
          setCelebratingGoal(g.id);
          setShowConfetti(true);
          setTimeout(() => setCelebratingGoal(null), 3000);
        }
        
        return { 
          ...g, 
          currentAmount: Math.min(newAmount, g.targetAmount),
          lastContribution: today,
          streak: newStreak
        };
      }
      return g;
    });

    setGoals(updatedGoals);
    checkAchievements(updatedGoals);
    setShowAddMoneyModal(false);
    setSelectedGoal(null);
    setAddAmount('');
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const getIconComponent = (category: string) => {
    const cat = categoryOptions.find(c => c.value === category);
    return cat ? cat.icon : Target;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string, text: string, border: string, progress: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200', progress: 'bg-blue-500' },
      sky: { bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-200', progress: 'bg-sky-500' },
      red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200', progress: 'bg-red-500' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', progress: 'bg-orange-500' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', progress: 'bg-purple-500' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200', progress: 'bg-indigo-500' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200', progress: 'bg-green-500' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200', progress: 'bg-pink-500' },
      emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200', progress: 'bg-emerald-500' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              {['🎉', '⭐', '🎊', '✨', '🌟', '💫', '🎯'][Math.floor(Math.random() * 7)]}
            </div>
          ))}
        </div>
      )}

      {/* Achievement Unlock Notification */}
      {unlockedAchievement && (
        <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-xl shadow-2xl border-4 border-white animate-bounce">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              {React.createElement(unlockedAchievement.icon, { className: 'w-10 h-10 text-yellow-600' })}
            </div>
            <div>
              <p className="text-white text-sm">🎉 Achievement Unlocked!</p>
              <h3 className="text-white">{unlockedAchievement.name}</h3>
              <p className="text-white text-sm">{unlockedAchievement.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Milestone Notification */}
      {milestoneReached && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-xl shadow-2xl border-4 border-white animate-pulse">
          <div className="text-center">
            <div className="text-6xl mb-2">{milestoneReached.milestone.emoji}</div>
            <h3 className="text-white mb-1">{milestoneReached.milestone.message}</h3>
            <p className="text-white text-sm">{milestoneReached.goal.name}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-gray-900 flex items-center gap-2">
            <Target className="w-8 h-8" />
            Savings Goals 🎯
          </h1>
          <p className="text-gray-600 mt-1">Turn your dreams into reality, one rupee at a time! 💪✨</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAchievements(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:scale-105 transition-transform shadow-md"
          >
            <Trophy className="w-5 h-5" />
            Achievements
            <span className="bg-white text-orange-600 px-2 py-0.5 rounded-full text-xs">
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Goal
          </button>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-xl text-white text-center transform hover:scale-105 transition-transform">
        <p className="text-lg animate-pulse">{motivationalQuotes[currentQuote]}</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200 hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">💰 Money Saved</p>
              <p className="text-gray-900 mt-1">₹{totalSaved.toLocaleString('en-IN')}</p>
              <p className="text-green-600 text-sm mt-1">Keep it up! 🔥</p>
            </div>
            <div className="w-12 h-12 bg-green-200 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">🎯 Dream Amount</p>
              <p className="text-gray-900 mt-1">₹{totalTarget.toLocaleString('en-IN')}</p>
              <p className="text-blue-600 text-sm mt-1">You got this! 💪</p>
            </div>
            <div className="w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200 hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">🚀 Active Goals</p>
              <p className="text-gray-900 mt-1">{goals.length} {goals.length === 1 ? 'Goal' : 'Goals'}</p>
              <p className="text-purple-600 text-sm mt-1">Stay focused! ✨</p>
            </div>
            <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-xl text-white">
        <div className="flex justify-between items-center mb-3">
          <h3>Overall Progress</h3>
          <span className="text-2xl">{overallProgress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <p className="text-gray-300 mt-2">
          ₹{totalSaved.toLocaleString('en-IN')} of ₹{totalTarget.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Insights & Stats */}
      {goals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl border-2 border-cyan-200">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-cyan-600" />
              <h3 className="text-gray-900">Fastest Goal</h3>
            </div>
            <p className="text-gray-900">
              {goals.reduce((fastest, goal) => {
                const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
                const fastestProgress = calculateProgress(fastest.currentAmount, fastest.targetAmount);
                return progress > fastestProgress ? goal : fastest;
              }, goals[0]).name}
            </p>
            <p className="text-cyan-600 text-sm mt-1">
              {calculateProgress(
                goals.reduce((fastest, goal) => {
                  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
                  const fastestProgress = calculateProgress(fastest.currentAmount, fastest.targetAmount);
                  return progress > fastestProgress ? goal : fastest;
                }, goals[0]).currentAmount,
                goals.reduce((fastest, goal) => {
                  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
                  const fastestProgress = calculateProgress(fastest.currentAmount, fastest.targetAmount);
                  return progress > fastestProgress ? goal : fastest;
                }, goals[0]).targetAmount
              ).toFixed(1)}% complete! ⚡
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200">
            <div className="flex items-center gap-3 mb-3">
              <Flame className="w-6 h-6 text-orange-600" />
              <h3 className="text-gray-900">Best Streak</h3>
            </div>
            <p className="text-gray-900">
              {Math.max(...goals.map(g => g.streak || 0), 0)} Days
            </p>
            <p className="text-orange-600 text-sm mt-1">
              {Math.max(...goals.map(g => g.streak || 0), 0) >= 7 
                ? "You're on fire! 🔥" 
                : "Keep contributing daily! 💪"}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-6 h-6 text-purple-600" />
              <h3 className="text-gray-900">Achievements</h3>
            </div>
            <p className="text-gray-900">
              {achievements.filter(a => a.unlocked).length}/{achievements.length} Unlocked
            </p>
            <p className="text-purple-600 text-sm mt-1">
              {achievements.filter(a => !a.unlocked).length === 0 
                ? "All unlocked! 🎉" 
                : `${achievements.filter(a => !a.unlocked).length} more to go! ✨`}
            </p>
          </div>
        </div>
      )}

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-12 rounded-xl border-2 border-dashed border-purple-300 text-center">
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-gray-900 mb-2">Time to Dream Big! 🚀</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Whether it's that gaming laptop, a trip with friends, or building your safety net - 
            let's make it happen! Every big goal starts with a small step. 💪
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-8 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:scale-105 transition-transform shadow-lg"
          >
            🎯 Create Your First Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const Icon = getIconComponent(goal.category);
            const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
            const monthlyRequired = calculateMonthlyRequired(goal.currentAmount, goal.targetAmount, goal.deadline);
            const daysLeft = getDaysLeft(goal.deadline);
            const colors = getColorClasses(goal.color);
            const isCompleted = progress >= 100;
            const isCelebrating = celebratingGoal === goal.id;

            return (
              <div
                key={goal.id}
                className={`bg-white rounded-xl border-2 overflow-hidden transition-all ${
                  isCompleted ? 'border-green-300 bg-green-50' : colors.border
                } ${isCelebrating ? 'animate-pulse' : ''}`}
              >
                {/* Goal Header */}
                <div className={`${isCompleted ? 'bg-green-100' : colors.bg} p-4 border-b ${colors.border}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${isCompleted ? 'bg-green-200' : 'bg-white'} rounded-lg flex items-center justify-center ${colors.border} border`}>
                        {isCompleted ? (
                          <Check className={`w-6 h-6 text-green-600`} />
                        ) : (
                          <Icon className={`w-6 h-6 ${colors.text}`} />
                        )}
                      </div>
                      <div>
                        <h3 className="text-gray-900 flex items-center gap-2">
                          {goal.name}
                          {goal.streak && goal.streak >= 7 && (
                            <span className="flex items-center gap-1 bg-orange-100 px-2 py-0.5 rounded-full text-xs text-orange-600">
                              <Flame className="w-3 h-3" />
                              {goal.streak} day streak!
                            </span>
                          )}
                        </h3>
                        <p className="text-gray-600">
                          {isCompleted ? (
                            <span className="text-green-600 flex items-center gap-1">
                              <PartyPopper className="w-4 h-4" /> Goal Achieved!
                            </span>
                          ) : (
                            `${categoryOptions.find(c => c.value === goal.category)?.label}`
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Goal Body */}
                <div className="p-4 space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className={`${isCompleted ? 'text-green-600' : colors.text}`}>
                        {progress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`${isCompleted ? 'bg-green-500' : colors.progress} h-2.5 rounded-full transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Amount Info */}
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-600">Current Amount</p>
                      <p className="text-gray-900">₹{goal.currentAmount.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">Target Amount</p>
                      <p className="text-gray-900">₹{goal.targetAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Deadline & Monthly Required */}
                  {!isCompleted && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`${colors.bg} p-3 rounded-lg border ${colors.border}`}>
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Calendar className="w-4 h-4" />
                          <span>Deadline</span>
                        </div>
                        <p className="text-gray-900">
                          {new Date(goal.deadline).toLocaleDateString('en-IN', { 
                            day: 'numeric', 
                            month: 'short', 
                            year: 'numeric' 
                          })}
                        </p>
                        <p className={`text-sm ${daysLeft < 30 ? 'text-red-600' : colors.text}`}>
                          {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                        </p>
                      </div>

                      <div className={`${colors.bg} p-3 rounded-lg border ${colors.border}`}>
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <IndianRupee className="w-4 h-4" />
                          <span>Monthly</span>
                        </div>
                        <p className="text-gray-900">
                          ₹{monthlyRequired.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </p>
                        <p className={`text-sm ${colors.text}`}>to reach goal</p>
                      </div>
                    </div>
                  )}

                  {/* Add Money Button */}
                  <button
                    onClick={() => {
                      setSelectedGoal(goal);
                      setShowAddMoneyModal(true);
                    }}
                    className={`w-full py-2.5 ${
                      isCompleted 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-gray-800 hover:bg-gray-900'
                    } text-white rounded-lg transition-colors flex items-center justify-center gap-2`}
                    disabled={isCompleted}
                  >
                    <Plus className="w-5 h-5" />
                    {isCompleted ? 'Goal Completed!' : 'Add Money'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Create New Goal</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Goal Name</label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  placeholder="e.g., New Laptop"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Category</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Target Amount (₹)</label>
                <input
                  type="number"
                  value={newGoal.targetAmount}
                  onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                  placeholder="50000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Deadline</label>
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddGoal}
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Create Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Money Modal */}
      {showAddMoneyModal && selectedGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Add Money to Goal</h3>
              <button onClick={() => setShowAddMoneyModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600">Goal: <span className="text-gray-900">{selectedGoal.name}</span></p>
              <p className="text-gray-600">Current: <span className="text-gray-900">₹{selectedGoal.currentAmount.toLocaleString('en-IN')}</span></p>
              <p className="text-gray-600">Remaining: <span className="text-gray-900">₹{(selectedGoal.targetAmount - selectedGoal.currentAmount).toLocaleString('en-IN')}</span></p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Amount to Add (₹)</label>
                <input
                  type="number"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  placeholder="5000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  autoFocus
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 2000, 5000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setAddAmount(amt.toString())}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAddMoneyModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMoney}
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Add Money
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievements Modal */}
      {showAchievements && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-auto">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-gray-900 flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                  Achievements & Trophies 🏆
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  {achievements.filter(a => a.unlocked).length} of {achievements.length} unlocked
                </p>
              </div>
              <button onClick={() => setShowAchievements(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    achievement.unlocked
                      ? `bg-gradient-to-br from-${achievement.color}-50 to-${achievement.color}-100 border-${achievement.color}-300 scale-100`
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 ${achievement.unlocked ? `bg-${achievement.color}-200` : 'bg-gray-200'} rounded-full flex items-center justify-center`}>
                      {React.createElement(achievement.icon, {
                        className: `w-8 h-8 ${achievement.unlocked ? `text-${achievement.color}-600` : 'text-gray-400'}`
                      })}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-gray-900">{achievement.name}</h4>
                        {achievement.unlocked && <Check className="w-5 h-5 text-green-600" />}
                      </div>
                      <p className="text-gray-600 text-sm mt-1">{achievement.description}</p>
                      {achievement.unlocked && achievement.unlockedAt && (
                        <p className="text-xs text-gray-500 mt-2">
                          Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString('en-IN')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
              <p className="text-center text-gray-700">
                Keep saving to unlock more achievements! 🌟
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}