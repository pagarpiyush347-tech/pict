interface NewsItem {
  id: string;
  title: string;
  timeAgo: string;
  url: string;
  icons: string[];
}

export function MarketNewsSection() {
  const newsItems: NewsItem[] = [
    {
      id: '1',
      title: 'DJI: Dow Jones Gets a Lift from Nike After Apple CEO Unveils $2.9 Million Stake',
      timeAgo: '10 hours ago',
      url: 'https://www.tradingview.com/news/tradingview:2b1e27dd2094b:0-dji-dow-jones-gets-a-lift-from-nike-after-apple-ceo-unveils-2-9-million-stake/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['📊', '⚫']
    },
    {
      id: '2',
      title: 'SPX: S&P 500 Hits New Record as Santa Rally Brings Gifts to Stock Traders',
      timeAgo: 'yesterday',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🎯', '💯']
    },
    {
      id: '3',
      title: 'XAG/USD: Silver Smashes Through $70 to Set New Record. Why Is It Up 140% This Year?',
      timeAgo: '2 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🥈', '💰']
    },
    {
      id: '4',
      title: 'USD/JPY: Dollar Push Eases from 11-Month High as Yen Shows Signs of Revival',
      timeAgo: '2 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🇺🇸', '🇯🇵']
    },
    {
      id: '5',
      title: 'IXIC: Nasdaq Composite Jumps 0.5% in Broad Rally. New Record Before Year\'s Out?',
      timeAgo: '2 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['📈']
    },
    {
      id: '6',
      title: 'GOOGL: Alphabet Stock Crowned as 2025\'s Big Tech Winner. How Did That Happen?',
      timeAgo: '3 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🔍']
    },
    {
      id: '7',
      title: 'XAU/USD: Gold Punches Through $4,400 for New All-Time High. It\'s Up 70% in 2025.',
      timeAgo: '3 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🥇', '💵', '💰']
    },
    {
      id: '8',
      title: 'SPX: S&P 500 Futures Rise as Markets Ho-Ho-Hold for Year-End Santa Rally',
      timeAgo: '3 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['💯']
    },
    {
      id: '9',
      title: 'NKE: Nike Stock Crashes 10% Despite Revenue Beat. But China Sales Drop 17%.',
      timeAgo: '6 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['⚫']
    },
    {
      id: '10',
      title: 'USD/JPY: Dollar Gains Despite Bank of Japan Raising Rates to 30-Year High. What Happened?',
      timeAgo: '6 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🇺🇸', '🇯🇵']
    },
    {
      id: '11',
      title: 'IXIC: Nasdaq Composite Jumps 1.8% as US Inflation Hits 2.7% in November',
      timeAgo: '6 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['📈']
    },
    {
      id: '12',
      title: 'SPX: S&P 500 Posts Fourth Losing Day in a Row. Nasdaq Wipes Out 1.8%',
      timeAgo: '7 days ago',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['💯']
    },
    {
      id: '13',
      title: 'DJI: Dow Jones Sheds 300 Points as Jobs Data Shows Unemployment on the Rise',
      timeAgo: 'Dec 17',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['📊']
    },
    {
      id: '14',
      title: 'IXIC: Nasdaq Composite Slides Ahead of Delayed Jobs Data. Here\'s What to Expect.',
      timeAgo: 'Dec 16',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🎯', '🥇', '⚪', '⚫']
    },
    {
      id: '15',
      title: 'XAU/USD: Gold Climbs to $4,350 as Traders Chase Fresh Record High Before End of Year',
      timeAgo: 'Dec 15',
      url: 'https://www.tradingview.com/news/?utm_campaign=timeline&utm_medium=widget&utm_source=localhost',
      icons: ['🥇']
    }
  ];

  const handleNewsClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header removed per request */}

      {/* Top Stories Section */}
      <div className="p-6 pt-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-bold text-gray-900">Top Stories</h3>
          <div className="text-xl font-bold text-gray-900">TV</div>
        </div>

        {/* News Grid - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-10">
          {newsItems.map((news) => (
            <button
              key={news.id}
              onClick={() => handleNewsClick(news.url)}
              className="group text-left transition-all block"
            >
              <div className="flex items-center gap-1.5 mb-3">
                {news.icons.map((icon, idx) => (
                  <div
                    key={idx}
                    className="w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[10px] flex-shrink-0"
                  >
                    {icon}
                  </div>
                ))}
                <span className="text-xs text-gray-500 ml-1">{news.timeAgo}</span>
              </div>
              <p className="text-[15px] text-gray-900 leading-[1.6] group-hover:text-blue-600 transition-colors">
                {news.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}