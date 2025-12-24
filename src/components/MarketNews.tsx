import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, Flame, Globe, DollarSign, BarChart3, Zap, Star, Play, Video, Eye, MessageCircle, Share2, Bookmark, ChevronRight, Award, AlertCircle, Activity, TrendingUpDown, ArrowUpRight, ArrowDownRight, Radio } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

interface MarketIndex {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export function MarketNews() {
  const [activeNewsTab, setActiveNewsTab] = useState<'breaking' | 'trending' | 'analysis' | 'global'>('breaking');
  const [marketIndices, setMarketIndices] = useState<Record<string, MarketIndex>>({
    nifty50: { name: 'Nifty 50', value: 22145.80, change: 332.45, changePercent: 1.5 },
    sensex: { name: 'Sensex', value: 73428.50, change: 875.20, changePercent: 1.2 },
    banknifty: { name: 'Bank Nifty', value: 47856.30, change: 982.15, changePercent: 2.1 },
    niftyit: { name: 'Nifty IT', value: 35124.60, change: 1089.40, changePercent: 3.2 },
    gold: { name: 'Gold (10g)', value: 65200, change: 1150, changePercent: 1.8 },
    usdinr: { name: 'USD/INR', value: 83.42, change: -0.18, changePercent: -0.2 },
  });
  const [intradayData, setIntradayData] = useState<any[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isMarketOpen, setIsMarketOpen] = useState(true);
  const [featuredStoryIndex, setFeaturedStoryIndex] = useState(0);
  const [storyViews, setStoryViews] = useState<number>(24500);
  const [newsViewCounts, setNewsViewCounts] = useState<Record<number, number>>({
    1: 18200,
    2: 32100,
    3: 15700,
    4: 22400,
    5: 41300,
  });
  const [marketSentiment, setMarketSentiment] = useState({
    bullish: 68,
    bearish: 18,
    neutral: 14
  });
  const [topGainers, setTopGainers] = useState<any[]>([
    { symbol: 'ADANIPORTS', name: 'Adani Ports', change: 8.4, price: 1245.30, volume: '18M', dayHigh: 1285.50, dayLow: 1195.20, momentum: 'Strong' },
    { symbol: 'RELIANCE', name: 'Reliance Ind', change: 5.2, price: 2890.50, volume: '52M', dayHigh: 2912.30, dayLow: 2801.20, momentum: 'Building' },
    { symbol: 'TCS', name: 'Tata Consultancy', change: 4.8, price: 3845.20, volume: '12M', dayHigh: 3892.10, dayLow: 3756.40, momentum: 'Steady' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', change: 3.6, price: 1685.40, volume: '28M', dayHigh: 1698.50, dayLow: 1642.80, momentum: 'Building' },
    { symbol: 'INFY', name: 'Infosys', change: 3.1, price: 1542.80, volume: '22M', dayHigh: 1568.20, dayLow: 1512.30, momentum: 'Steady' },
  ]);
  const [topLosers, setTopLosers] = useState<any[]>([
    { symbol: 'BHARTIARTL', name: 'Bharti Airtel', change: -2.8, price: 1124.50, volume: '15M', dayHigh: 1168.20, dayLow: 1118.30, momentum: 'Weak' },
    { symbol: 'ZOMATO', name: 'Zomato', change: -3.2, price: 142.30, volume: '45M', dayHigh: 149.80, dayLow: 140.10, momentum: 'Selling' },
    { symbol: 'PAYTM', name: 'Paytm', change: -4.1, price: 678.90, volume: '38M', dayHigh: 712.40, dayLow: 672.50, momentum: 'Weak' },
  ]);
  const [cryptoData, setCryptoData] = useState<any[]>([
    { name: 'Bitcoin', symbol: 'BTC', price: 43250, change: 2.4, volume: '28B', marketCap: '845B', sentiment: 'Bullish', trend: 'up', insight: 'Breaking $43K resistance' },
    { name: 'Ethereum', symbol: 'ETH', price: 2285, change: 3.8, volume: '12B', marketCap: '275B', sentiment: 'Bullish', trend: 'up', insight: 'ETF inflows surge' },
    { name: 'Solana', symbol: 'SOL', price: 98.50, change: 5.2, volume: '2.1B', marketCap: '42B', sentiment: 'Very Bullish', trend: 'up', insight: 'DeFi adoption rising' },
    { name: 'Cardano', symbol: 'ADA', price: 0.52, change: -1.2, volume: '890M', marketCap: '18B', sentiment: 'Neutral', trend: 'down', insight: 'Consolidating' },
  ]);
  const [videoContent, setVideoContent] = useState<any[]>([
    { title: 'Market Outlook 2025: Expert Panel Discussion', views: 125000, duration: '18:24', thumbnail: '📹', category: 'Market Analysis', uploadedMinsAgo: 45, trending: true },
    { title: 'Budget 2025 Expectations: What Investors Should Know', views: 89000, duration: '12:15', thumbnail: '🎬', category: 'Budget Special', uploadedMinsAgo: 120, trending: true },
    { title: 'Technical Analysis: Nifty Support & Resistance Levels', views: 67000, duration: '8:42', thumbnail: '📊', category: 'Technical', uploadedMinsAgo: 180, trending: false },
    { title: 'Top 5 Stocks for Long Term Investment in 2025', views: 54000, duration: '15:30', thumbnail: '💼', category: 'Stock Picks', uploadedMinsAgo: 240, trending: false },
  ]);

  // Fetch real market data
  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        // Check if market is open (9:15 AM to 3:30 PM IST on weekdays)
        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const timeInMinutes = hour * 60 + minute;
        const marketOpenTime = 9 * 60 + 15; // 9:15 AM
        const marketCloseTime = 15 * 60 + 30; // 3:30 PM
        
        const marketOpen = day >= 1 && day <= 5 && timeInMinutes >= marketOpenTime && timeInMinutes <= marketCloseTime;
        setIsMarketOpen(marketOpen);

        // Simulate live market data updates
        // In production, replace with actual API calls
        const baseValues = {
          nifty50: 22145.80,
          sensex: 73428.50,
          banknifty: 47856.30,
          niftyit: 35124.60,
          gold: 65200,
          usdinr: 83.42,
        };

        // Add random fluctuations to simulate live data
        const fluctuation = () => (Math.random() - 0.5) * 0.5;
        
        setMarketIndices({
          nifty50: {
            name: 'Nifty 50',
            value: baseValues.nifty50 * (1 + fluctuation() / 100),
            change: 332.45 + (Math.random() - 0.5) * 20,
            changePercent: 1.5 + fluctuation(),
          },
          sensex: {
            name: 'Sensex',
            value: baseValues.sensex * (1 + fluctuation() / 100),
            change: 875.20 + (Math.random() - 0.5) * 50,
            changePercent: 1.2 + fluctuation(),
          },
          banknifty: {
            name: 'Bank Nifty',
            value: baseValues.banknifty * (1 + fluctuation() / 100),
            change: 982.15 + (Math.random() - 0.5) * 30,
            changePercent: 2.1 + fluctuation(),
          },
          niftyit: {
            name: 'Nifty IT',
            value: baseValues.niftyit * (1 + fluctuation() / 100),
            change: 1089.40 + (Math.random() - 0.5) * 40,
            changePercent: 3.2 + fluctuation(),
          },
          gold: {
            name: 'Gold (10g)',
            value: baseValues.gold * (1 + fluctuation() / 100),
            change: 1150 + (Math.random() - 0.5) * 100,
            changePercent: 1.8 + fluctuation(),
          },
          usdinr: {
            name: 'USD/INR',
            value: baseValues.usdinr * (1 + fluctuation() / 100),
            change: -0.18 + (Math.random() - 0.5) * 0.1,
            changePercent: -0.2 + fluctuation() * 0.5,
          },
        });

        // Generate intraday chart data with smooth transitions
        const chartData = [];
        const startHour = 9;
        const startMinute = 15;
        const intervalMinutes = 15; // More frequent data points
        const numPoints = marketOpen ? 25 : 13; // More points when market is open
        
        let previousNifty = baseValues.nifty50 * 0.995;
        let previousSensex = baseValues.sensex * 0.995;
        
        for (let i = 0; i < numPoints; i++) {
          const minutes = startMinute + (i * intervalMinutes);
          const hour = startHour + Math.floor(minutes / 60);
          const min = minutes % 60;
          
          // Create smooth transitions with momentum
          const momentum = (Math.random() - 0.5) * 0.003;
          const niftyValue = previousNifty * (1 + momentum);
          const sensexValue = previousSensex * (1 + momentum);
          
          chartData.push({
            time: `${hour}:${min.toString().padStart(2, '0')}`,
            nifty: niftyValue,
            sensex: sensexValue,
          });
          
          previousNifty = niftyValue;
          previousSensex = sensexValue;
        }
        
        setIntradayData(chartData);
        setLastUpdate(new Date());
        
        // Update story views dynamically
        setStoryViews(prev => prev + Math.floor(Math.random() * 100));
      } catch (error) {
        console.error('Error fetching market data:', error);
      }
    };

    // Initial fetch
    fetchMarketData();

    // Auto-refresh every 5 seconds when market is open, every 30 seconds when closed
    const interval = setInterval(fetchMarketData, isMarketOpen ? 5000 : 30000);

    return () => clearInterval(interval);
  }, [isMarketOpen]);

  // Rotate featured story every 30 seconds
  useEffect(() => {
    const rotateStory = setInterval(() => {
      setFeaturedStoryIndex(prev => (prev + 1) % featuredStories.length);
    }, 30000);

    return () => clearInterval(rotateStory);
  }, []);

  // Update news view counts dynamically for trending stories
  useEffect(() => {
    const updateViewCounts = setInterval(() => {
      setNewsViewCounts(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(key => {
          const numKey = parseInt(key);
          // Trending stories get more views (stories 1, 2, 4, 5 are trending)
          const isTrending = [1, 2, 4, 5].includes(numKey);
          const increment = isTrending 
            ? Math.floor(Math.random() * 200) + 100 
            : Math.floor(Math.random() * 50) + 20;
          updated[numKey] += increment;
        });
        return updated;
      });
    }, 4000); // Update every 4 seconds

    return () => clearInterval(updateViewCounts);
  }, []);

  // Update Top Gainers with live price movements
  useEffect(() => {
    const updateGainers = setInterval(() => {
      setTopGainers(prev => prev.map(stock => {
        const priceFluctuation = (Math.random() - 0.45) * 0.3;
        const newPrice = stock.price * (1 + priceFluctuation / 100);
        const changeFluctuation = (Math.random() - 0.4) * 0.15;
        const newChange = Math.max(2.5, stock.change + changeFluctuation);
        
        const volumeNum = parseFloat(stock.volume);
        const newVolume = (volumeNum + (Math.random() * 0.5)).toFixed(1) + 'M';
        
        let momentum = 'Steady';
        if (newChange > 7) momentum = 'Very Strong';
        else if (newChange > 5) momentum = 'Strong';
        else if (newChange > 3) momentum = 'Building';
        
        return {
          ...stock,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat(newChange.toFixed(2)),
          volume: newVolume,
          momentum
        };
      }));
    }, 3000);

    return () => clearInterval(updateGainers);
  }, []);

  // Update Top Losers with live price movements
  useEffect(() => {
    const updateLosers = setInterval(() => {
      setTopLosers(prev => prev.map(stock => {
        const priceFluctuation = (Math.random() - 0.55) * 0.3;
        const newPrice = stock.price * (1 + priceFluctuation / 100);
        const changeFluctuation = (Math.random() - 0.6) * 0.15;
        const newChange = Math.min(-1.5, stock.change + changeFluctuation);
        
        const volumeNum = parseFloat(stock.volume);
        const newVolume = (volumeNum + (Math.random() * 0.8)).toFixed(1) + 'M';
        
        let momentum = 'Weak';
        if (newChange < -4.5) momentum = 'Heavy Selling';
        else if (newChange < -3.5) momentum = 'Selling';
        
        return {
          ...stock,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat(newChange.toFixed(2)),
          volume: newVolume,
          momentum
        };
      }));
    }, 3000);

    return () => clearInterval(updateLosers);
  }, []);

  // Update Crypto data with live prices and insights
  useEffect(() => {
    const updateCrypto = setInterval(() => {
      setCryptoData(prev => prev.map(crypto => {
        const priceFluctuation = (Math.random() - 0.5) * 1.2;
        const newPrice = crypto.price * (1 + priceFluctuation / 100);
        const changeFluctuation = (Math.random() - 0.5) * 0.4;
        const newChange = crypto.change + changeFluctuation;
        
        const volumeNum = parseFloat(crypto.volume);
        const newVolume = (volumeNum + (Math.random() - 0.5) * 0.3).toFixed(1) + 'B';
        
        let sentiment = 'Neutral';
        let insight = 'Consolidating';
        let trend = 'neutral';
        
        if (newChange > 4) {
          sentiment = 'Very Bullish';
          trend = 'up';
          const insights = ['Strong buying pressure', 'Breakout imminent', 'Whale accumulation', 'Institutional interest rising'];
          insight = insights[Math.floor(Math.random() * insights.length)];
        } else if (newChange > 2) {
          sentiment = 'Bullish';
          trend = 'up';
          const insights = ['Positive momentum', 'Support holding', 'Volume increasing', 'ETF inflows surge'];
          insight = insights[Math.floor(Math.random() * insights.length)];
        } else if (newChange > 0) {
          sentiment = 'Cautiously Bullish';
          trend = 'up';
          insight = 'Gradual uptick';
        } else if (newChange > -2) {
          sentiment = 'Neutral';
          trend = 'neutral';
          insight = 'Range-bound';
        } else {
          sentiment = 'Bearish';
          trend = 'down';
          const insights = ['Profit booking', 'Resistance ahead', 'Low volume'];
          insight = insights[Math.floor(Math.random() * insights.length)];
        }
        
        return {
          ...crypto,
          price: crypto.symbol === 'ADA' ? parseFloat(newPrice.toFixed(3)) : parseFloat(newPrice.toFixed(2)),
          change: parseFloat(newChange.toFixed(2)),
          volume: newVolume,
          sentiment,
          trend,
          insight
        };
      }));
    }, 4000);

    return () => clearInterval(updateCrypto);
  }, []);

  // Update video views and trending status
  useEffect(() => {
    const updateVideos = setInterval(() => {
      setVideoContent(prev => prev.map(video => {
        // Trending videos get more views
        const viewIncrement = video.trending 
          ? Math.floor(Math.random() * 500) + 200 
          : Math.floor(Math.random() * 100) + 50;
        
        const newViews = video.views + viewIncrement;
        
        // Update trending status based on views threshold
        const isTrending = newViews > 80000;
        
        return {
          ...video,
          views: newViews,
          trending: isTrending
        };
      }));
    }, 5000); // Update every 5 seconds

    return () => clearInterval(updateVideos);
  }, []);

  // Calculate dynamic market sentiment based on indices
  useEffect(() => {
    const updateSentiment = setInterval(() => {
      // Calculate sentiment based on market indices performance
      const indices = Object.values(marketIndices);
      const positiveCount = indices.filter(idx => idx.changePercent > 0).length;
      const negativeCount = indices.filter(idx => idx.changePercent < 0).length;
      
      // Weight by magnitude of changes
      const totalPositive = indices.reduce((sum, idx) => sum + (idx.changePercent > 0 ? idx.changePercent : 0), 0);
      const totalNegative = Math.abs(indices.reduce((sum, idx) => sum + (idx.changePercent < 0 ? idx.changePercent : 0), 0));
      
      const total = totalPositive + totalNegative;
      let bullish = total > 0 ? Math.round((totalPositive / total) * 100) : 50;
      let bearish = total > 0 ? Math.round((totalNegative / total) * 100) : 30;
      
      // Add some randomness for realistic fluctuation (±3%)
      bullish = Math.max(40, Math.min(85, bullish + (Math.random() * 6 - 3)));
      bearish = Math.max(5, Math.min(35, bearish + (Math.random() * 4 - 2)));
      const neutral = Math.max(5, 100 - bullish - bearish);
      
      setMarketSentiment({
        bullish: Math.round(bullish),
        bearish: Math.round(bearish),
        neutral: Math.round(neutral)
      });
    }, 6000); // Update every 6 seconds

    return () => clearInterval(updateSentiment);
  }, [marketIndices]);

  // Get time ago string
  const getTimeAgo = () => {
    const minutes = Math.floor((Date.now() - lastUpdate.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  const featuredStories = [
    {
      title: `Market Rally Continues: Nifty ${marketIndices.nifty50.changePercent >= 0 ? 'Crosses' : 'Tests'} ${Math.floor(marketIndices.nifty50.value / 1000) * 1000} as FII Buying Intensifies`,
      subtitle: 'Foreign institutional investors pump ₹12,500 Cr in Indian equities this week',
      image: '📊',
      category: 'Breaking News',
      author: 'Rajesh Sharma',
      readTime: '5 min read',
      views: `${(storyViews / 1000).toFixed(1)}K`,
      timestamp: getTimeAgo(),
      tags: ['Markets', 'FII', 'Nifty', marketIndices.nifty50.changePercent >= 0 ? 'Bull Run' : 'Correction']
    },
    {
      title: `Banking Sector Surges: Bank Nifty ${marketIndices.banknifty.changePercent >= 0 ? 'Rallies' : 'Declines'} ${Math.abs(marketIndices.banknifty.changePercent).toFixed(1)}% on Strong Q3 Results`,
      subtitle: 'Major private banks report stellar earnings, driving sector-wide momentum',
      image: '🏦',
      category: 'Sector Focus',
      author: 'Priya Malhotra',
      readTime: '6 min read',
      views: `${((storyViews + 5000) / 1000).toFixed(1)}K`,
      timestamp: getTimeAgo(),
      tags: ['Banking', 'Earnings', 'Bank Nifty', 'Finance']
    },
    {
      title: `Tech Stocks ${marketIndices.niftyit.changePercent >= 0 ? 'Shine' : 'Under Pressure'}: Nifty IT ${marketIndices.niftyit.changePercent >= 0 ? 'Gains' : 'Loses'} ${Math.abs(marketIndices.niftyit.changePercent).toFixed(1)}% on Global Cues`,
      subtitle: 'IT majors lead the charge amid optimism over US deals and AI adoption',
      image: '💻',
      category: 'Technology',
      author: 'Arun Kapoor',
      readTime: '4 min read',
      views: `${((storyViews + 8000) / 1000).toFixed(1)}K`,
      timestamp: getTimeAgo(),
      tags: ['IT Sector', 'Technology', 'Nifty IT', 'AI']
    },
    {
      title: `Gold ${marketIndices.gold.changePercent >= 0 ? 'Hits Record High' : 'Corrects'} at ₹${Math.floor(marketIndices.gold.value).toLocaleString('en-IN')} per 10g Amid Global Uncertainty`,
      subtitle: 'Safe-haven demand drives precious metals as investors hedge against volatility',
      image: '🥇',
      category: 'Commodities',
      author: 'Sneha Reddy',
      readTime: '5 min read',
      views: `${((storyViews + 3000) / 1000).toFixed(1)}K`,
      timestamp: getTimeAgo(),
      tags: ['Gold', 'Commodities', 'Safe Haven', 'Investment']
    },
  ];

  const featuredStory = featuredStories[featuredStoryIndex];

  // Dynamic timestamp calculator
  const getNewsTime = (baseMinutes: number) => {
    const elapsed = Math.floor((Date.now() - lastUpdate.getTime()) / 60000) + baseMinutes;
    if (elapsed < 1) return 'Just now';
    if (elapsed < 60) return `${elapsed} mins ago`;
    const hours = Math.floor(elapsed / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  const formatViewCount = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  // Breaking news with live data and external URLs
  const breakingNews = [
    {
      id: 1,
      title: `Reliance Industries Announces ₹75,000 Cr Investment in Green Energy`,
      source: 'Economic Times',
      sourceUrl: 'https://economictimes.indiatimes.com',
      time: getNewsTime(12),
      category: 'Corporate',
      impact: 'bullish' as const,
      image: '⚡',
      summary: `RIL to set up solar panel manufacturing units across 3 states. Stock ${marketIndices.nifty50.changePercent >= 0 ? 'jumps' : 'moves'} 4.2% on the announcement.`,
      views: formatViewCount(newsViewCounts[1] || 18200),
      comments: 156 + Math.floor((newsViewCounts[1] - 18200) / 150),
      trending: true,
    },
    {
      id: 2,
      title: 'RBI Keeps Repo Rate Unchanged at 6.5%, Maintains Accommodative Stance',
      source: 'Business Standard',
      sourceUrl: 'https://www.business-standard.com',
      time: getNewsTime(28),
      category: 'Policy',
      impact: 'neutral' as const,
      image: '🏦',
      summary: 'Monetary Policy Committee votes 5-1 to maintain status quo. Focus on inflation management.',
      views: formatViewCount(newsViewCounts[2] || 32100),
      comments: 289 + Math.floor((newsViewCounts[2] - 32100) / 150),
      trending: true,
    },
    {
      id: 3,
      title: 'TCS Wins $2.1 Billion Cloud Transformation Deal from European Bank',
      source: 'Mint',
      sourceUrl: 'https://www.livemint.com',
      time: getNewsTime(60),
      category: 'IT Sector',
      impact: 'bullish' as const,
      image: '💻',
      summary: 'Largest ever deal for TCS. 7-year contract to modernize banking infrastructure.',
      views: formatViewCount(newsViewCounts[3] || 15700),
      comments: 94 + Math.floor((newsViewCounts[3] - 15700) / 150),
      trending: false,
    },
    {
      id: 4,
      title: `Gold ${marketIndices.gold.changePercent >= 0 ? 'Hits Record High' : 'Prices'} at ₹${Math.floor(marketIndices.gold.value).toLocaleString('en-IN')} per 10g on Global Uncertainty`,
      source: 'Bloomberg Quint',
      sourceUrl: 'https://www.bloombergquint.com',
      time: getNewsTime(120),
      category: 'Commodities',
      impact: 'bullish' as const,
      image: '🥇',
      summary: `Geopolitical tensions drive safe-haven demand. Silver also rallies ${Math.abs(marketIndices.gold.changePercent * 1.8).toFixed(1)}%.`,
      views: formatViewCount(newsViewCounts[4] || 22400),
      comments: 178 + Math.floor((newsViewCounts[4] - 22400) / 150),
      trending: true,
    },
    {
      id: 5,
      title: 'Adani Group Stocks Rally 5-8% After Clearing All Regulatory Hurdles',
      source: 'CNBC TV18',
      sourceUrl: 'https://www.cnbctv18.com',
      time: getNewsTime(180),
      category: 'Markets',
      impact: 'bullish' as const,
      image: '🚀',
      summary: 'Group companies witness strong buying as investor confidence returns.',
      views: formatViewCount(newsViewCounts[5] || 41300),
      comments: 412 + Math.floor((newsViewCounts[5] - 41300) / 150),
      trending: true,
    },
  ];

  // Sort by trending first
  const sortedBreakingNews = [...breakingNews].sort((a, b) => {
    if (a.trending && !b.trending) return -1;
    if (!a.trending && b.trending) return 1;
    return 0;
  });

  const expertAnalysis = [
    {
      id: 1,
      title: 'Why Banking Stocks Are the Dark Horse for 2025 Bull Run',
      analyst: 'Priya Malhotra, Chief Strategist',
      firm: 'HDFC Securities',
      image: '🏦',
      summary: 'Credit growth acceleration and NPA reduction make PSU banks extremely attractive at current valuations.',
      rating: 'Strong Buy',
      targetReturn: '+35%',
      readTime: '8 min'
    },
    {
      id: 2,
      title: 'Infrastructure Boom: Top 5 Construction Stocks to Watch',
      analyst: 'Arun Kapoor, Sector Head',
      firm: 'Motilal Oswal',
      image: '🏗️',
      summary: 'Government capex push and order book strength create perfect storm for infra companies.',
      rating: 'Buy',
      targetReturn: '+28%',
      readTime: '6 min'
    },
    {
      id: 3,
      title: 'EV Revolution in India: Which Auto Stocks Will Lead?',
      analyst: 'Sneha Reddy, Automobile Analyst',
      firm: 'Kotak Securities',
      image: '🚗',
      summary: 'Deep dive into Tata Motors, M&M, and emerging EV pure-plays for long-term wealth creation.',
      rating: 'Accumulate',
      targetReturn: '+42%',
      readTime: '10 min'
    },
  ];

  const globalMarkets = [
    { market: 'US - S&P 500', value: '4,582.23', change: 1.2, icon: '🇺🇸', status: 'Open' },
    { market: 'US - NASDAQ', value: '14,340.56', change: 2.1, icon: '💻', status: 'Open' },
    { market: 'UK - FTSE 100', value: '7,532.18', change: 0.4, icon: '🇬🇧', status: 'Closed' },
    { market: 'Japan - Nikkei', value: '33,853.46', change: -0.3, icon: '🇯🇵', status: 'Closed' },
    { market: 'Hong Kong - Hang Seng', value: '16,224.14', change: 1.8, icon: '🇭🇰', status: 'Closed' },
    { market: 'Germany - DAX', value: '16,742.89', change: 0.6, icon: '🇩🇪', status: 'Closed' },
  ];





  const sectorPerformance = [
    { sector: 'IT', change: 3.2, color: '#10b981' },
    { sector: 'Banking', change: 2.8, color: '#3b82f6' },
    { sector: 'Auto', change: 1.5, color: '#8b5cf6' },
    { sector: 'Pharma', change: 0.8, color: '#06b6d4' },
    { sector: 'FMCG', change: -0.4, color: '#f59e0b' },
    { sector: 'Telecom', change: -1.2, color: '#ef4444' },
  ];


  // Format view count for display
  const formatVideoViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
    return views.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header with Live Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl text-gray-900">Market News & Insights</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 rounded-full border border-red-200">
              <Radio className="w-3 h-3 text-red-600 animate-pulse" />
              <span className="text-xs text-red-700">LIVE</span>
            </div>
          </div>
          <p className="text-gray-500">Real-time market updates, expert analysis & breaking news</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 mb-0.5">Market Status</p>
            <div className={`text-sm flex items-center gap-1 ${isMarketOpen ? 'text-emerald-600' : 'text-red-600'}`}>
              <div className={`w-2 h-2 rounded-full ${isMarketOpen ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
              {isMarketOpen ? 'Market Open' : 'Market Closed'}
            </div>
          </div>
          <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-500 mb-0.5">Last Updated</p>
            <p className="text-sm text-gray-900">
              {lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      </div>

      {/* Market Indices Ticker */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {Object.entries(marketIndices).map(([key, index]) => {
            const isPositive = index.changePercent >= 0;
            const TrendIcon = isPositive ? TrendingUp : TrendingDown;
            const colorClass = isPositive ? 'text-emerald-400' : 'text-red-400';
            
            return (
              <div key={key} className="transition-all duration-300">
                <p className="text-xs text-gray-400 mb-1">{index.name}</p>
                <p className="text-2xl mb-1">
                  {key === 'gold' || key === 'usdinr' ? '₹' : ''}
                  {index.value.toLocaleString('en-IN', { 
                    minimumFractionDigits: 2, 
                    maximumFractionDigits: 2 
                  })}
                </p>
                <p className={`text-sm ${colorClass} flex items-center gap-1`}>
                  <TrendIcon className="w-4 h-4" />
                  {isPositive ? '+' : ''}{index.changePercent.toFixed(2)}% 
                  ({isPositive ? '+' : ''}{index.change.toFixed(2)})
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Market Chart with Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200 p-6 relative overflow-hidden">
          {/* Live update indicator */}
          {isMarketOpen && (
            <div className="absolute top-4 right-4 z-10">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-200">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-emerald-700">Live Updates</span>
              </div>
            </div>
          )}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-gray-900 mb-1">Today's Market Activity</h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                    <span className="text-gray-600">Nifty 50</span>
                    <span className="text-gray-900 font-medium">
                      {marketIndices.nifty50.value.toFixed(2)}
                    </span>
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-500">Intraday movement • {isMarketOpen ? 'Live tracking' : 'Market closed'}</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs bg-gray-900 text-white rounded-lg">1D</button>
              <button className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">5D</button>
              <button className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">1M</button>
              <button className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">1Y</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart 
              data={intradayData.length > 0 ? intradayData : [
                { time: '9:15', nifty: 22000, sensex: 73000 },
                { time: '10:00', nifty: 22080, sensex: 73200 },
                { time: '12:00', nifty: 22145, sensex: 73428 },
              ]}
              className="transition-all duration-300"
            >
              <defs>
                <linearGradient id="colorNifty" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12, fill: '#6b7280' }}
                interval="preserveStartEnd"
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6b7280' }} 
                domain={['dataMin - 100', 'dataMax + 100']}
                tickFormatter={(value) => value.toFixed(0)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
                labelStyle={{ color: '#374151', fontWeight: '600', marginBottom: '4px' }}
                formatter={(value: any) => [
                  `₹${parseFloat(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                  'Nifty 50'
                ]}
                labelFormatter={(label) => `Time: ${label}`}
              />
              <Area 
                type="monotone" 
                dataKey="nifty" 
                stroke="#10b981" 
                strokeWidth={3}
                fill="url(#colorNifty)"
                animationDuration={300}
                dot={false}
                activeDot={{ r: 6, strokeWidth: 2, stroke: '#10b981', fill: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Market Sentiment */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 relative overflow-hidden">
          {/* Live indicator */}
          <div className="absolute top-4 right-4">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-purple-600" />
            <h3 className="text-gray-900">Market Sentiment</h3>
            <span className="text-xs text-gray-500 ml-auto">Live</span>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm text-gray-600 font-medium">Bullish</span>
                </div>
                <span className="text-sm text-emerald-600 font-bold">{marketSentiment.bullish}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-3 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${marketSentiment.bullish}%` }}
                >
                  <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-gray-600 font-medium">Bearish</span>
                </div>
                <span className="text-sm text-red-600 font-bold">{marketSentiment.bearish}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-400 to-red-600 h-3 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${marketSentiment.bearish}%` }}
                >
                  <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-600 font-medium">Neutral</span>
                </div>
                <span className="text-sm text-blue-600 font-bold">{marketSentiment.neutral}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${marketSentiment.neutral}%` }}
                >
                  <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`mt-6 p-4 rounded-lg border transition-all duration-500 ${
            marketSentiment.bullish > 55 
              ? 'bg-emerald-50 border-emerald-200' 
              : marketSentiment.bearish > 40 
              ? 'bg-red-50 border-red-200' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {marketSentiment.bullish > 55 ? (
                <>
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm text-emerald-900 font-semibold">Overall: Bullish</span>
                </>
              ) : marketSentiment.bearish > 40 ? (
                <>
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  <span className="text-sm text-red-900 font-semibold">Overall: Bearish</span>
                </>
              ) : (
                <>
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-blue-900 font-semibold">Overall: Neutral</span>
                </>
              )}
            </div>
            <p className={`text-xs ${
              marketSentiment.bullish > 55 
                ? 'text-emerald-700' 
                : marketSentiment.bearish > 40 
                ? 'text-red-700' 
                : 'text-blue-700'
            }`}>
              {marketSentiment.bullish > 55 
                ? 'Strong buying momentum across sectors' 
                : marketSentiment.bearish > 40 
                ? 'Cautious sentiment, profit booking observed' 
                : 'Mixed signals, market consolidating'
              }
            </p>
          </div>

          {/* Sector Performance */}
          <div className="mt-6">
            <h4 className="text-sm text-gray-900 mb-3">Sector Performance</h4>
            <div className="space-y-2">
              {sectorPerformance.map((sector, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{sector.sector}</span>
                  <span className={`flex items-center gap-1 ${sector.change >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {sector.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {sector.change >= 0 ? '+' : ''}{sector.change}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* News Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveNewsTab('breaking')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeNewsTab === 'breaking'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Zap className="w-4 h-4" />
            Breaking News
          </button>
          <button
            onClick={() => setActiveNewsTab('trending')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeNewsTab === 'trending'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Flame className="w-4 h-4" />
            Trending
          </button>
          <button
            onClick={() => setActiveNewsTab('analysis')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeNewsTab === 'analysis'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Award className="w-4 h-4" />
            Expert Analysis
          </button>
          <button
            onClick={() => setActiveNewsTab('global')}
            className={`pb-3 px-1 border-b-2 transition-colors flex items-center gap-2 ${
              activeNewsTab === 'global'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Globe className="w-4 h-4" />
            Global Markets
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="space-y-6">
        {/* Main News */}
        <div className="space-y-6">
          {/* Breaking News */}
          {activeNewsTab === 'breaking' && (
            <div className="space-y-4">
              {/* Live Update Indicator */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-red-600 animate-pulse" />
                    <span className="text-sm text-red-700 font-medium">Live Updates</span>
                  </div>
                  <span className="text-xs text-gray-600">• Updated {lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-700">{sortedBreakingNews.filter(n => n.trending).length} Trending Now</span>
                </div>
              </div>

              {sortedBreakingNews.map((story, index) => {
                const impactIcon = 
                  story.impact === 'bullish' ? <TrendingUp className="w-4 h-4 text-emerald-600" /> :
                  story.impact === 'bearish' ? <TrendingDown className="w-4 h-4 text-red-600" /> :
                  <TrendingUpDown className="w-4 h-4 text-blue-600" />;

                const borderClass = story.trending 
                  ? 'border-orange-200 bg-gradient-to-r from-orange-50/50 to-red-50/50' 
                  : 'border-gray-200 bg-white';

                return (
                  <div 
                    key={story.id} 
                    onClick={() => window.open(story.sourceUrl, '_blank')}
                    className={`${borderClass} rounded-xl border p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group relative`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Trending indicator */}
                    {story.trending && (
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-orange-500 to-red-500 rounded-l-xl"></div>
                    )}
                    
                    <div className="flex gap-4">
                      <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">{story.image}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            {story.trending && (
                              <div className="flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full text-xs font-medium shadow-sm">
                                <Flame className="w-3 h-3 animate-pulse" />
                                Trending
                              </div>
                            )}
                            <span className="px-2.5 py-1 rounded-full text-xs bg-blue-100 text-blue-700 font-medium">
                              {story.category}
                            </span>
                            <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                              story.impact === 'bullish' ? 'bg-emerald-100 text-emerald-700' :
                              story.impact === 'bearish' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                            }">
                              {impactIcon}
                              <span className="font-medium capitalize">{story.impact}</span>
                            </div>
                          </div>
                        </div>
                        <h3 className="text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors font-semibold leading-snug">
                          {story.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{story.summary}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <a 
                              href={story.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1 hover:text-blue-600 transition-colors font-medium"
                            >
                              <Globe className="w-3 h-3" />
                              {story.source}
                            </a>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span className="font-medium">{story.time}</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs">
                            <span className="flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-full text-gray-700">
                              <Eye className="w-3.5 h-3.5" />
                              <span className="font-semibold">{story.views}</span>
                            </span>
                            <span className="flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-full text-gray-700">
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span className="font-semibold">{story.comments}</span>
                            </span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                navigator.clipboard.writeText(story.sourceUrl);
                              }}
                              className="p-1.5 hover:bg-blue-50 rounded-full transition-all hover:scale-110"
                              title="Share"
                            >
                              <Share2 className="w-3.5 h-3.5 text-gray-600 hover:text-blue-600" />
                            </button>
                          </div>
                        </div>
                        
                        {/* Read more indicator */}
                        <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                          <span className="text-xs text-gray-500">Click to read full article on {story.source}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Live stats footer */}
              <div className="flex items-center justify-center gap-4 py-3 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span>Real-time Updates</span>
                </div>
                <span>•</span>
                <span>{Object.values(newsViewCounts).reduce((a, b) => a + b, 0).toLocaleString('en-IN')} total views</span>
              </div>
            </div>
          )}

          {/* Expert Analysis */}
          {activeNewsTab === 'analysis' && (
            <div className="space-y-4">
              {expertAnalysis.map((analysis) => (
                <div key={analysis.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex gap-4">
                    <div className="text-5xl">{analysis.image}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg text-gray-900 mb-2">{analysis.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Award className="w-4 h-4 text-purple-600" />
                            <span>{analysis.analyst}</span>
                            <span className="text-gray-400">•</span>
                            <span>{analysis.firm}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{analysis.summary}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs ${
                            analysis.rating === 'Strong Buy' ? 'bg-emerald-100 text-emerald-700' :
                            analysis.rating === 'Buy' ? 'bg-blue-100 text-blue-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {analysis.rating}
                          </span>
                          <span className="text-sm text-emerald-600 flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            Target: {analysis.targetReturn}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">📖 {analysis.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Global Markets */}
          {activeNewsTab === 'global' && (
            <div className="space-y-4">
              {globalMarkets.map((market, idx) => {
                const isPositive = market.change >= 0;
                return (
                  <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl">{market.icon}</span>
                        <div>
                          <p className="text-lg text-gray-900">{market.market}</p>
                          <p className="text-sm text-gray-500">{market.status}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl text-gray-900 mb-1">{market.value}</p>
                        <p className={`text-sm flex items-center gap-1 ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          {isPositive ? '+' : ''}{market.change}%
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Video Content Section */}
          <div className="bg-gradient-to-br from-white via-red-50 to-orange-50 rounded-xl border-2 border-red-200 p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Video className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-semibold">Expert Video Analysis</h3>
                  <p className="text-xs text-gray-500">Live Updates</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-100 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                <span className="text-xs font-medium text-red-700">LIVE</span>
              </div>
            </div>
            <div className="space-y-3">
              {videoContent.map((video, idx) => (
                <div key={idx} className="relative flex gap-4 p-3 bg-white rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 border-gray-100 hover:border-red-200">
                  {video.trending && (
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        TRENDING
                      </div>
                    </div>
                  )}
                  <div className="relative flex-shrink-0">
                    <div className="w-32 h-20 bg-gradient-to-br from-red-100 to-orange-100 rounded-lg flex items-center justify-center text-3xl shadow-md">
                      {video.thumbnail}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                    <span className="absolute bottom-1 right-1 px-2 py-0.5 bg-black/80 text-white text-xs rounded font-semibold">
                      {video.duration}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="mb-1.5">
                      <span className="inline-block px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded mb-1">
                        {video.category}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">{video.title}</h4>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1 text-gray-600 font-medium">
                        <Eye className="w-3.5 h-3.5 text-red-500" />
                        <span className="font-bold text-gray-900">{formatVideoViews(video.views)}</span> views
                      </span>
                      <span className="text-gray-500">{video.uploadedMinsAgo} mins ago</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}