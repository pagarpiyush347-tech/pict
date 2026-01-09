import { ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';

interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  icon: string;
  marketCap: string;
  fdMarketCap: string;
  price: string;
  availCoins: string;
  totalCoins: string;
  tradedVol: string;
  change: number;
  tradingViewSymbol: string;
}

const cryptoData: CryptoData[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    marketCap: '1.75T',
    fdMarketCap: '1.84T',
    price: '87,458',
    availCoins: '19.97M',
    totalCoins: '21M',
    tradedVol: '21.57B',
    change: -0.17,
    tradingViewSymbol: 'BITSTAMP:BTCUSD'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    icon: 'Ξ',
    marketCap: '353.38B',
    fdMarketCap: '353.38B',
    price: '2,927.87',
    availCoins: '120.69M',
    totalCoins: '120.69M',
    tradedVol: '11.88B',
    change: -0.65,
    tradingViewSymbol: 'BITSTAMP:ETHUSD'
  },
  {
    id: 'tether',
    name: 'Tether USDt',
    symbol: 'USDT',
    icon: '₮',
    marketCap: '186.76B',
    fdMarketCap: '188.72B',
    price: '0.99929',
    availCoins: '186.89B',
    totalCoins: '188.85B',
    tradedVol: '55.35B',
    change: 0.01,
    tradingViewSymbol: 'BINANCE:USDTUSD'
  },
  {
    id: 'bnb',
    name: 'Binance Coin',
    symbol: 'BNB',
    icon: 'BNB',
    marketCap: '115.77B',
    fdMarketCap: '115.77B',
    price: '840.5',
    availCoins: '137.73M',
    totalCoins: '137.73M',
    tradedVol: '1.44B',
    change: -0.71,
    tradingViewSymbol: 'BINANCE:BNBUSD'
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    icon: 'XRP',
    marketCap: '113.37B',
    fdMarketCap: '187.17B',
    price: '1.87166',
    availCoins: '60.57B',
    totalCoins: '100B',
    tradedVol: '1.53B',
    change: 0.55,
    tradingViewSymbol: 'BITSTAMP:XRPUSD'
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    icon: 'SOL',
    marketCap: '68.63B',
    fdMarketCap: '75.26B',
    price: '122.00',
    availCoins: '562.54M',
    totalCoins: '616.86M',
    tradedVol: '1.91B',
    change: -0.36,
    tradingViewSymbol: 'BINANCE:SOLUSD'
  },
  {
    id: 'tron',
    name: 'TRON',
    symbol: 'TRX',
    icon: 'TRX',
    marketCap: '26.52B',
    fdMarketCap: '26.52B',
    price: '0.28003082',
    availCoins: '94.69B',
    totalCoins: '94.69B',
    tradedVol: '512.07M',
    change: -0.14,
    tradingViewSymbol: 'BINANCE:TRXUSD'
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    icon: 'Ð',
    marketCap: '21.32B',
    fdMarketCap: '21.32B',
    price: '0.1269',
    availCoins: '168.04B',
    totalCoins: '168.04B',
    tradedVol: '538.76M',
    change: -1.55,
    tradingViewSymbol: 'BINANCE:DOGEUSD'
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    icon: 'ADA',
    marketCap: '12.86B',
    fdMarketCap: '16.11B',
    price: '0.358',
    availCoins: '35.93B',
    totalCoins: '45B',
    tradedVol: '343.04M',
    change: 0.28,
    tradingViewSymbol: 'BINANCE:ADAUSD'
  },
  {
    id: 'bitcoin-cash',
    name: 'Bitcoin Cash',
    symbol: 'BCH',
    icon: 'BCH',
    marketCap: '11.68B',
    fdMarketCap: '12.28B',
    price: '584.99',
    availCoins: '19.97M',
    totalCoins: '21M',
    tradedVol: '299.13M',
    change: 2.85,
    tradingViewSymbol: 'BINANCE:BCHUSD'
  }
];

export function CryptoMarketScreener() {
  const handleCryptoClick = (tradingViewSymbol: string) => {
    const url = `https://www.tradingview.com/chart/?symbol=${tradingViewSymbol}&utm_campaign=cryptomktscreener&utm_medium=widget_new&utm_source=app`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Cryptocurrency Market</h3>
            <p className="text-sm text-gray-500 mt-0.5">292 matches • Live prices from TradingView</p>
          </div>
          <a
            href="https://www.tradingview.com/markets/cryptocurrencies/prices-all/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            View All on TradingView
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mkt Cap
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                FD Mkt Cap
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Avail Coins
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Coins
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Traded Vol
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Chg %
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {cryptoData.map((crypto) => (
              <tr
                key={crypto.id}
                onClick={() => handleCryptoClick(crypto.tradingViewSymbol)}
                className="hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {crypto.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                        {crypto.name}
                      </div>
                      <div className="text-xs text-gray-500">{crypto.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                  {crypto.marketCap}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                  {crypto.fdMarketCap}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-gray-900">
                  ${crypto.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                  {crypto.availCoins}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                  {crypto.totalCoins}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                  {crypto.tradedVol}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold">
                  <span className={`flex items-center justify-end gap-1 ${
                    crypto.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {crypto.change >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {crypto.change >= 0 ? '+' : ''}{crypto.change.toFixed(2)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
