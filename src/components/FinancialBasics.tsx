import { useState } from 'react';
import { BookOpen, Clock, CheckCircle, ArrowRight, Lightbulb, TrendingUp, Shield, AlertCircle, DollarSign, Target, X, Trophy, Zap, Star, Award, Rocket, Flame, Sparkles, Coffee, CreditCard, TrendingDown, Package } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: 'foundations' | 'investing' | 'mistakes' | 'mindset' | 'quickwins';
  icon: any;
  content: {
    intro: string;
    points: string[];
    example: string;
    takeaway: string;
  };
  relatedTo: string;
  personalizedFor?: string;
}

const lessons: Lesson[] = [
  // MODULE 1: Real-Life Money Foundations (Start Here)
  {
    id: 'money-disappears',
    title: 'Why Does My Money Disappear So Fast?',
    description: 'The real reasons behind month-end empty pockets',
    duration: '2 min',
    category: 'foundations',
    icon: AlertCircle,
    relatedTo: 'If you often wonder where your money went',
    personalizedFor: 'overspending',
    content: {
      intro: 'It\'s not about earning less—it\'s about invisible spending. Most students lose money to things they don\'t even remember buying.',
      points: [
        'Food delivery apps make ordering too easy—₹200 here, ₹300 there adds up fast',
        'Auto-renewing subscriptions you forgot (Netflix, Spotify, Amazon Prime)',
        'Impulse buys near college gates—samosas, tea, cigarettes',
        'Weekend hangouts where everyone says "we\'ll split later" but forget',
      ],
      example: 'Arjun tracked his spending for one week. He found ₹800 on food delivery, ₹400 on snacks between classes, and ₹300 on Uber. That\'s ₹6,000/month on things he barely remembered.',
      takeaway: 'Track for one week. You\'ll immediately see where your money actually goes.'
    }
  },
  {
    id: 'saving-spending-investing',
    title: 'Saving vs Spending vs Investing—In Simple Words',
    description: 'What each actually means in your daily life',
    duration: '2 min',
    category: 'foundations',
    icon: DollarSign,
    relatedTo: 'Understanding where your money should go',
    content: {
      intro: 'Think of your money like water in three different buckets. Each bucket has a different job.',
      points: [
        'Spending = Money for this month (food, transport, outings, bills)',
        'Saving = Money for next 6-12 months (emergency fund, upcoming expenses)',
        'Investing = Money for 3+ years (growing wealth, future goals)',
        'You need all three—not just one'
      ],
      example: 'Priya earns ₹25,000. She keeps ₹18,000 for spending, ₹5,000 in savings account (emergency), and ₹2,000 in mutual fund SIP (long-term). Simple.',
      takeaway: 'Spending today, saving for soon, investing for later—all three matter.'
    }
  },
  {
    id: 'emergency-fund-students',
    title: 'What Is an Emergency Fund and Why Students Need It',
    description: 'Your financial safety net explained simply',
    duration: '3 min',
    category: 'foundations',
    icon: Shield,
    relatedTo: 'When AI suggests building emergency savings',
    personalizedFor: 'low_savings',
    content: {
      intro: 'An emergency fund is money you don\'t touch unless something unexpected happens. Not for sales, not for trips—just emergencies.',
      points: [
        'Laptop breaks before exams—you need ₹15,000 immediately',
        'Sudden medical expense or family emergency',
        'Lost your part-time job and need rent money',
        'Bike accident repair or urgent travel home'
      ],
      example: 'Neha\'s phone stopped working during placements. She had ₹8,000 saved as emergency fund, bought a new phone same day, and didn\'t miss any interview calls.',
      takeaway: 'Start with ₹5,000-10,000. Add ₹500-1,000 monthly until you have 3 months of expenses saved.'
    }
  },
  {
    id: 'why-budget-reduces-stress',
    title: 'Why Budgeting Reduces Stress (Not Freedom)',
    description: 'How knowing your limits actually frees you up',
    duration: '2 min',
    category: 'foundations',
    icon: Target,
    relatedTo: 'When you feel guilty about spending',
    content: {
      intro: 'A budget isn\'t about saying NO to everything. It\'s about knowing exactly how much you CAN spend without worry.',
      points: [
        'You know you can afford that ₹200 lunch with friends',
        'No panic at month-end wondering if you have rent money',
        'You can treat yourself guilt-free because it\'s planned',
        'Less fighting with parents about "where the money went"'
      ],
      example: 'Rohan budgeted ₹3,000/month for outings. Every weekend he went out without stress because he knew his rent and food were already covered.',
      takeaway: 'Budget = permission to spend on what you planned, without the guilt or panic.'
    }
  },

  // MODULE 2: Beginner Investing Concepts (Education Only)
  {
    id: 'what-is-sip',
    title: 'What Is SIP and Why Beginners Start Here',
    description: 'The simplest way to start investing explained',
    duration: '3 min',
    category: 'investing',
    icon: TrendingUp,
    relatedTo: 'When AI suggests starting investments',
    content: {
      intro: 'SIP means Systematic Investment Plan. It\'s just auto-investing a fixed amount monthly into mutual funds. That\'s it.',
      points: [
        'You invest ₹1,000-5,000 every month automatically',
        'Money goes into a mutual fund (basket of many stocks)',
        'You don\'t need to time the market or pick stocks',
        'Safe, simple, and good for long-term (5+ years)'
      ],
      example: 'Kavya started a ₹2,000 SIP in an index fund. For 3 years, ₹2,000 auto-debited monthly. She never thought about it. Today she has ₹80,000+ without any stress.',
      takeaway: 'SIP = simple, automatic, beginner-friendly. Start small, stay consistent.'
    }
  },
  {
    id: 'what-is-stock',
    title: 'What Does Owning a Stock Actually Mean?',
    description: 'Understanding what you buy when you invest',
    duration: '2 min',
    category: 'investing',
    icon: Package,
    relatedTo: 'Before investing in individual stocks',
    content: {
      intro: 'A stock is a tiny piece of ownership in a company. When you buy Reliance stock, you literally own a tiny part of Reliance.',
      points: [
        'If the company grows, your stock value increases',
        'If company struggles, stock value drops',
        'You can earn from price increase OR dividends (company profit sharing)',
        'It\'s not gambling—it\'s owning part of real businesses'
      ],
      example: 'Aditya bought 10 shares of TCS at ₹3,000 each. TCS did well, shares went to ₹3,500. He made ₹5,000 profit. But if TCS struggled, he could\'ve lost money too.',
      takeaway: 'Stock = tiny ownership in a company. Value goes up and down based on company performance.'
    }
  },
  {
    id: 'risk-levels-explained',
    title: 'Risk Levels Explained: Low, Medium, High',
    description: 'What beginners should pick and why',
    duration: '3 min',
    category: 'investing',
    icon: AlertCircle,
    relatedTo: 'When choosing investment options',
    content: {
      intro: 'All investments have risk. The question is: how much risk can you handle without losing sleep?',
      points: [
        'Low Risk: Fixed deposits, govt bonds—safe, slow growth (~6-7% yearly)',
        'Medium Risk: Index funds, large-cap mutual funds—balanced (~10-12%)',
        'High Risk: Individual stocks, crypto—can double OR lose 50% easily',
        'Beginners should start low-to-medium until they understand markets'
      ],
      example: 'Meera (beginner) put ₹50,000 in FD (safe), ₹20,000 in index fund SIP (medium risk). No high-risk until she learned more. She slept peacefully every night.',
      takeaway: 'Start safe. Learn. Then increase risk slowly if you want to.'
    }
  },
  {
    id: 'avoid-day-trading',
    title: 'Why Beginners Should Avoid Day Trading',
    description: 'The truth about quick-profit schemes',
    duration: '2 min',
    category: 'investing',
    icon: TrendingDown,
    relatedTo: 'When considering active trading',
    content: {
      intro: 'Day trading sounds exciting—buy morning, sell evening, make profits. But 90% of beginners lose money doing this.',
      points: [
        'Requires full-time attention and experience',
        'High brokerage and tax charges eat profits',
        'Emotional decisions lead to panic buying/selling',
        'It\'s not investing—it\'s gambling without skill'
      ],
      example: 'Rohan started day trading with ₹30,000. In 2 months, he lost ₹12,000 through bad trades and brokerage fees. He switched to SIP and stopped watching prices daily.',
      takeaway: 'Day trading = gambling. Beginners should invest long-term, not trade short-term.'
    }
  },
  {
    id: 'gold-safety-vs-hype',
    title: 'Gold: Safety Asset vs Hype',
    description: 'When gold makes sense and when it doesn\'t',
    duration: '2 min',
    category: 'investing',
    icon: Shield,
    relatedTo: 'When considering gold investments',
    content: {
      intro: 'Gold is safe, but it doesn\'t grow wealth like stocks. It protects money during crisis, but won\'t make you rich.',
      points: [
        'Good for safety and emergencies (5-10% of portfolio)',
        'Doesn\'t give high returns—just protects value',
        'Digital gold (apps) is easier than physical jewelry',
        'Don\'t buy gold expecting 20% returns—that\'s hype'
      ],
      example: 'Priya keeps 10% savings in digital gold (₹10,000). It won\'t grow fast, but if markets crash or emergency happens, gold holds value.',
      takeaway: 'Gold = safety, not growth. Keep some, but don\'t expect miracles.'
    }
  },

  // MODULE 3: Mistakes Students Commonly Make
  {
    id: 'small-expenses-drain',
    title: 'Small Daily Expenses That Silently Drain Money',
    description: 'The ₹50 purchases that cost you ₹15,000 yearly',
    duration: '2 min',
    category: 'mistakes',
    icon: Coffee,
    relatedTo: 'If you\'re always broke by month-end',
    personalizedFor: 'frequent_small_purchases',
    content: {
      intro: 'That ₹50 chai, ₹100 parcel, ₹80 auto ride—they feel tiny. But they quietly steal thousands every month.',
      points: [
        'Daily ₹100 coffee = ₹3,000/month = ₹36,000/year',
        'Food delivery 3x/week = ₹6,000+/month on convenience fees alone',
        'Impulse snacks near class = ₹1,500/month you don\'t notice',
        'Forgotten subscriptions = ₹500-1,000/month on autopilot'
      ],
      example: 'Arjun tracked "small" expenses for a week: ₹600 on chai/snacks, ₹400 on autos, ₹800 on random food. That\'s ₹7,200/month or ₹86,000/year on things he barely enjoyed.',
      takeaway: 'Track small expenses for ONE week. The total will shock you into awareness.'
    }
  },
  {
    id: 'emi-trap',
    title: 'Why Buying on EMIs Feels Cheap But Isn\'t',
    description: 'The hidden cost of "just ₹2,000/month"',
    duration: '3 min',
    category: 'mistakes',
    icon: CreditCard,
    relatedTo: 'Before buying anything on EMI',
    personalizedFor: 'emi_user',
    content: {
      intro: 'EMI makes expensive things feel affordable. "Just ₹2,000/month" sounds easy. But you\'re paying more AND losing future freedom.',
      points: [
        'Interest rates are hidden—you pay 12-18% extra on the actual price',
        'Once EMI starts, that money is locked for months/years',
        'Multiple EMIs = trapped cash flow, can\'t save or invest',
        'One missed EMI = penalty + credit score damage'
      ],
      example: 'Rohan bought a ₹40,000 phone on 12-month EMI at ₹3,800/month. Total paid: ₹45,600. If he saved ₹3,500/month, he\'d have bought it in 12 months AND saved ₹5,600.',
      takeaway: 'EMI = paying more + losing flexibility. Save first, buy later—you\'ll save thousands.'
    }
  },
  {
    id: 'chasing-trends',
    title: 'Chasing Trends Instead of Building Habits',
    description: 'Why copying friends rarely works',
    duration: '2 min',
    category: 'mistakes',
    icon: Flame,
    relatedTo: 'When feeling FOMO about investments',
    content: {
      intro: 'Friend made ₹10,000 in crypto. Another bought a stock that doubled. You want the same. But trends without understanding = losses.',
      points: [
        'What worked for them might not work for you',
        'You hear wins, not losses—survivorship bias',
        'Chasing trends = buying high, panicking, selling low',
        'Boring habits (SIP, saving) beat exciting trends long-term'
      ],
      example: 'Neha heard about crypto hype, invested ₹15,000 without research. Price crashed 40%, she panicked and sold at loss. Her friend who did SIP quietly made steady gains.',
      takeaway: 'Ignore hype. Build boring habits. They win over time.'
    }
  },
  {
    id: 'ignoring-savings',
    title: 'Ignoring Savings Until It\'s Too Late',
    description: 'Why "I\'ll start next month" never works',
    duration: '2 min',
    category: 'mistakes',
    icon: AlertCircle,
    relatedTo: 'If you haven\'t started saving yet',
    personalizedFor: 'non_saver',
    content: {
      intro: 'Most students think they\'ll save when they earn more. But higher income = higher expenses. The habit matters, not the amount.',
      points: [
        'Saving ₹500/month now builds the habit',
        'Waiting for "perfect time" = never starting',
        'Small amounts compound—₹1,000/month for 10 years = ₹2 lakh+',
        'Future emergencies don\'t wait for you to be ready'
      ],
      example: 'Kavya thought "₹1,000 is too small to save." She waited 3 years. Meanwhile, her friend Priya saved ₹1,000/month and had ₹40,000 when Kavya finally started at zero.',
      takeaway: 'Start now with whatever you can. Even ₹500/month beats waiting for the perfect time.'
    }
  },

  // MODULE 4: Quick Wins & Mindset Shifts
  {
    id: 'one-habit-saves-money',
    title: 'One Habit That Saves Money Without Effort',
    description: 'The "pay yourself first" rule',
    duration: '2 min',
    category: 'quickwins',
    icon: Rocket,
    relatedTo: 'Looking for easy wins',
    content: {
      intro: 'Most people save whatever is left at month-end (usually ₹0). Smart people save FIRST, then spend what\'s left.',
      points: [
        'Money comes in → immediately move ₹1,000-2,000 to savings',
        'Live on what remains—you adjust automatically',
        'No willpower needed—it happens before you can spend it',
        'Savings grow without you even thinking about it'
      ],
      example: 'Aditya set auto-transfer: every month ₹2,000 moved to savings account on salary day. He lived on remaining amount. In 1 year, he had ₹25,000 saved without trying.',
      takeaway: 'Pay yourself first. Save before you spend, not after.'
    }
  },
  {
    id: 'consistency-beats-big-savings',
    title: 'Why Consistency Beats Big One-Time Savings',
    description: 'Small regular wins compound into massive results',
    duration: '2 min',
    category: 'quickwins',
    icon: Star,
    relatedTo: 'Building lasting wealth',
    content: {
      intro: 'Saving ₹10,000 once feels great. But saving ₹1,000 every month for 12 months beats it—and builds a habit.',
      points: [
        'Consistency builds automatic behavior',
        'One-time savings create false confidence',
        'Monthly discipline = long-term wealth',
        'Compounding works best with regular additions'
      ],
      example: 'Rohan saved ₹15,000 in January, then nothing. Priya saved ₹1,500/month. After 12 months, Rohan had ₹15,000. Priya had ₹18,000 + a solid habit.',
      takeaway: 'Small, regular actions beat big, one-time efforts. Stay consistent.'
    }
  },
  {
    id: 'small-changes-big-savings',
    title: 'How Small Changes Lead to Big Monthly Savings',
    description: 'Tiny tweaks with massive impact',
    duration: '2 min',
    category: 'quickwins',
    icon: TrendingUp,
    relatedTo: 'Looking for easy money-saving tips',
    content: {
      intro: 'You don\'t need to cut all fun. Just replace expensive habits with cheaper alternatives—same enjoyment, way less cost.',
      points: [
        'Cafe coffee (₹200) → home coffee (₹20) = save ₹5,400/month',
        'Uber everywhere → bus/metro sometimes = save ₹2,000/month',
        'Food delivery → cooking twice/week = save ₹3,000/month',
        'Total saved from tiny changes = ₹10,000+/month'
      ],
      example: 'Neha stopped ordering breakfast daily (₹150). Made it at home (₹30). Saved ₹3,600/month. Took 30 minutes weekly. Barely noticed the effort.',
      takeaway: 'Swap expensive habits with cheaper ones. Small changes, huge savings.'
    }
  },

  // MODULE 5: Personalized Mindset Lessons
  {
    id: 'student-money-basics',
    title: 'Common Money Mistakes Students Make',
    description: 'Learn from others\' experiences to avoid these pitfalls',
    duration: '2 min',
    category: 'mindset',
    icon: Lightbulb,
    relatedTo: 'General financial awareness',
    content: {
      intro: 'I\'ve made these mistakes. Your seniors made them. You don\'t have to. Here\'s what to avoid.',
      points: [
        'Comparing lifestyle with friends who have different financial backgrounds',
        'Not asking parents/mentors when confused—pride costs money',
        'Waiting to "earn more" before learning to manage money',
        'Thinking budgeting means no fun—it actually means guilt-free fun'
      ],
      example: 'Rohan spent like his richer friends—trips, gadgets, outings. Ended up broke and borrowed money. Realized later: everyone\'s financial situation is different.',
      takeaway: 'Your money journey is yours. Don\'t compare. Start where you are.'
    }
  },
  {
    id: 'build-confidence',
    title: 'Why Learning Basics Builds Financial Confidence',
    description: 'Knowledge removes fear and confusion',
    duration: '2 min',
    category: 'mindset',
    icon: Award,
    relatedTo: 'Feeling overwhelmed by money decisions',
    content: {
      intro: 'Money feels scary when you don\'t understand it. Once you know the basics, decisions become way easier.',
      points: [
        'You understand what the AI advisor suggests and why',
        'You can spot bad financial advice from friends/family',
        'Emergency expenses don\'t cause panic anymore',
        'You feel in control instead of feeling lost'
      ],
      example: 'Kavya used to panic when AI suggested investments. After learning basics, she understood why SIP made sense for her goals. Now she invests confidently.',
      takeaway: 'Knowledge = confidence. Learn the basics, then money decisions feel natural.'
    }
  }
];

const categories = [
  { id: 'all', label: 'All Topics', icon: BookOpen },
  { id: 'foundations', label: 'Start Here 🚀', icon: Lightbulb },
  { id: 'investing', label: 'Investing Basics', icon: TrendingUp },
  { id: 'mistakes', label: 'Common Mistakes', icon: AlertCircle },
  { id: 'quickwins', label: 'Quick Wins', icon: Zap },
  { id: 'mindset', label: 'Mindset', icon: Award }
];

export function FinancialBasics() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [streak, setStreak] = useState<number>(3);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  const currentLevel = Math.floor(completedLessons.length / 2) + 1;
  const xpPoints = completedLessons.length * 100;
  const nextLevelXp = currentLevel * 200;

  const filteredLessons = selectedCategory === 'all' 
    ? lessons 
    : lessons.filter(l => l.category === selectedCategory);

  const handleComplete = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
    setSelectedLesson(null);
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'foundations': return Lightbulb;
      case 'investing': return TrendingUp;
      case 'mistakes': return AlertCircle;
      case 'quickwins': return Zap;
      case 'mindset': return Award;
      default: return BookOpen;
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Celebration Effect */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className="animate-bounce">
            <div className="text-8xl">🎉</div>
          </div>
        </div>
      )}

      {/* Epic Header with Gradient */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Rocket className="w-10 h-10 animate-pulse" />
                <h1 className="text-4xl font-black">💰 Money Basics</h1>
              </div>
              <p className="text-purple-100 text-lg font-medium">Learn what you need. Skip what you don't. All in 2-3 minutes.</p>
              <p className="text-purple-200 text-sm mt-2">💡 No exams. No pressure. Just clarity when you need it.</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-4 gap-4">
            {/* Level Badge */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border-2 border-white/20 hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-yellow-300" />
                <span className="text-sm font-semibold text-yellow-300">Your Level</span>
              </div>
              <div className="text-3xl font-black">{currentLevel}</div>
              <div className="text-xs text-purple-200 mt-1">Money Master</div>
            </div>

            {/* XP Progress */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border-2 border-white/20 hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="text-sm font-semibold text-yellow-300">XP Points</span>
              </div>
              <div className="text-3xl font-black">{xpPoints}</div>
              <div className="text-xs text-purple-200 mt-1">{nextLevelXp - xpPoints} to Level {currentLevel + 1}</div>
            </div>

            {/* Streak */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border-2 border-white/20 hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-orange-300" />
                <span className="text-sm font-semibold text-orange-300">Day Streak</span>
              </div>
              <div className="text-3xl font-black">{streak} 🔥</div>
              <div className="text-xs text-purple-200 mt-1">Keep it burning!</div>
            </div>

            {/* Completion */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border-2 border-white/20 hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-green-300" />
                <span className="text-sm font-semibold text-green-300">Completed</span>
              </div>
              <div className="text-3xl font-black">{completedLessons.length}/{lessons.length}</div>
              <div className="text-xs text-purple-200 mt-1">
                {Math.round((completedLessons.length / lessons.length) * 100)}% done!
              </div>
            </div>
          </div>

          {/* Quick Badges */}
          {completedLessons.length >= 4 && (
            <div className="mt-6 flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-4 border-2 border-yellow-400/50">
              <Award className="w-8 h-8 text-yellow-300" />
              <div>
                <div className="font-bold text-lg">🏆 Achievement Unlocked: Fast Learner!</div>
                <div className="text-sm text-purple-200">You've completed 4+ lessons. You're on fire! 🔥</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter - Gamified */}
      <div className="flex items-center gap-3 flex-wrap">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const categoryCount = lessons.filter(l => cat.id === 'all' || l.category === cat.id).length;
          const categoryCompleted = completedLessons.filter(id => {
            const lesson = lessons.find(l => l.id === id);
            return cat.id === 'all' || lesson?.category === cat.id;
          }).length;
          
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all font-bold relative overflow-hidden group ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl scale-105'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg hover:scale-105'
              }`}
            >
              <Icon className={`w-5 h-5 ${
                selectedCategory === cat.id ? 'animate-bounce' : ''
              }`} />
              <span>{cat.label}</span>
              {cat.id !== 'all' && categoryCompleted > 0 && (
                <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                  selectedCategory === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {categoryCompleted}/{categoryCount}
                </span>
              )}
              {selectedCategory === cat.id && (
                <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-yellow-300 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      {/* Lessons Grid - Gamified Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson, index) => {
          const Icon = lesson.icon;
          const CategoryIcon = getCategoryIcon(lesson.category);
          const isCompleted = completedLessons.includes(lesson.id);
          
          const cardColors = [
            'from-blue-500 to-cyan-500',
            'from-purple-500 to-pink-500',
            'from-orange-500 to-red-500',
            'from-green-500 to-emerald-500',
            'from-yellow-500 to-orange-500',
            'from-indigo-500 to-purple-500',
            'from-rose-500 to-pink-500',
            'from-teal-500 to-cyan-500'
          ];
          const cardColor = cardColors[index % cardColors.length];

          return (
            <div
              key={lesson.id}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl ${
                isCompleted ? 'ring-4 ring-green-400' : ''
              }`}
              onClick={() => setSelectedLesson(lesson)}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cardColor} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
              
              {/* Completed Badge */}
              {isCompleted && (
                <div className="absolute top-3 right-3 z-20 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                  <CheckCircle className="w-4 h-4" />
                  DONE! +100 XP
                </div>
              )}

              {/* Card Content */}
              <div className="relative z-10 p-6 text-white">
                {/* Icon */}
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl w-fit mb-4 group-hover:bg-white/30 transition-all">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Title */}
                <h3 className="font-black text-xl mb-3 leading-tight">
                  {lesson.title}
                </h3>

                {/* Description */}
                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  {lesson.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between pt-3 border-t border-white/20">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-bold">{lesson.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Zap className="w-4 h-4 text-yellow-300" />
                    <span className="text-sm font-bold">+100 XP</span>
                  </div>
                </div>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          );
        })}
      </div>

      {/* Motivational Banner */}
      {completedLessons.length === 0 && (
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white text-center shadow-lg">
          <Lightbulb className="w-12 h-12 mx-auto mb-3" />
          <h3 className="text-2xl font-black mb-2">👋 Start Wherever You Want</h3>
          <p className="text-lg font-medium">No pressure. No exams. Pick what interests you. Each lesson is 2-3 minutes.</p>
          <p className="text-sm mt-2 text-purple-100">💡 Recommended: Start with "Start Here 🚀" category</p>
        </div>
      )}

      {completedLessons.length > 0 && completedLessons.length < lessons.length && (
        <div className="bg-gradient-to-r from-green-400 via-teal-400 to-cyan-400 rounded-2xl p-6 text-white text-center shadow-lg">
          <Star className="w-12 h-12 mx-auto mb-3" />
          <h3 className="text-2xl font-black mb-2">🎯 Nice! You're Building Clarity</h3>
          <p className="text-lg font-medium">{completedLessons.length} lessons done. {lessons.length - completedLessons.length} more available when you need them.</p>
          <p className="text-sm mt-2 text-teal-100">Remember: There's no rush. Learn at your pace.</p>
        </div>
      )}

      {completedLessons.length === lessons.length && (
        <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-2xl p-8 text-white text-center shadow-2xl">
          <Trophy className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-3xl font-black mb-3">🎓 You've Explored Everything!</h3>
          <p className="text-xl font-bold mb-2">{completedLessons.length} lessons completed | Level {currentLevel}</p>
          <p className="text-lg">You now have the basics to manage money confidently and understand AI advice better! 💪</p>
        </div>
      )}

      {/* Lesson Detail Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                  {(() => {
                    const Icon = selectedLesson.icon;
                    return <Icon className="w-7 h-7 text-white" />;
                  })()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedLesson.title}</h2>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-blue-100 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedLesson.duration} read
                    </span>
                    <span className="text-sm text-blue-100">•</span>
                    <span className="text-sm text-blue-100 capitalize">{selectedLesson.category}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {/* Personalized Relevance */}
              {selectedLesson.personalizedFor && (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-orange-700 mb-1">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-semibold text-sm">💡 This might be helpful for you</span>
                  </div>
                  <p className="text-sm text-orange-900">Based on your spending patterns, this lesson could give you clarity.</p>
                </div>
              )}

              {/* Related Context */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-blue-700 mb-1">
                  <Lightbulb className="w-5 h-5" />
                  <span className="font-semibold text-sm">This helps when:</span>
                </div>
                <p className="text-sm text-blue-900">{selectedLesson.relatedTo}</p>
              </div>

              {/* Introduction */}
              <div>
                <p className="text-gray-700 text-base leading-relaxed">
                  {selectedLesson.content.intro}
                </p>
              </div>

              {/* Key Points */}
              <div>
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  Key Points
                </h3>
                <ul className="space-y-3">
                  {selectedLesson.content.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real Example */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Real Student Example
                </h3>
                <p className="text-gray-700 leading-relaxed italic">
                  {selectedLesson.content.example}
                </p>
              </div>

              {/* Takeaway */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  One Sentence Takeaway
                </h3>
                <p className="text-gray-700 leading-relaxed font-semibold text-lg">
                  {selectedLesson.content.takeaway}
                </p>
              </div>

              {/* Back to AI Advisor */}
              <div className="bg-gray-100 rounded-xl p-4 text-center">
                <p className="text-sm text-gray-600">Ready to apply what you learned?</p>
                <button className="mt-2 text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1 mx-auto">
                  Back to AI Assistant <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-200 px-8 py-5 bg-gray-50 flex items-center justify-between">
              <button
                onClick={() => setSelectedLesson(null)}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-white transition-colors font-medium"
              >
                Close
              </button>
              <button
                onClick={() => handleComplete(selectedLesson.id)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium flex items-center gap-2"
              >
                {completedLessons.includes(selectedLesson.id) ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    ✓ Got it
                  </>
                ) : (
                  <>
                    Mark as Read
                    <CheckCircle className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
