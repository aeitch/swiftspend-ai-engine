import { useState, useEffect } from 'react';

export interface MarketAsset {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  type: 'stock' | 'crypto';
  icon?: string;
}

const mockStocks: MarketAsset[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.52, change: 2.34, changePercent: 1.33, type: 'stock' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: -0.92, changePercent: -0.64, type: 'stock' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 4.56, changePercent: 1.22, type: 'stock' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: 1.89, changePercent: 1.07, type: 'stock' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: -3.20, changePercent: -1.27, type: 'stock' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, change: 12.45, changePercent: 1.44, type: 'stock' },
  { symbol: 'META', name: 'Meta Platforms', price: 505.75, change: 8.32, changePercent: 1.67, type: 'stock' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 198.40, change: -1.15, changePercent: -0.58, type: 'stock' },
];

const mockCryptos: MarketAsset[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 67542.80, change: 1234.50, changePercent: 1.86, type: 'crypto', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', price: 3456.72, change: -45.23, changePercent: -1.29, type: 'crypto', icon: 'Ξ' },
  { symbol: 'SOL', name: 'Solana', price: 172.35, change: 8.92, changePercent: 5.46, type: 'crypto', icon: '◎' },
  { symbol: 'ADA', name: 'Cardano', price: 0.58, change: 0.02, changePercent: 3.57, type: 'crypto', icon: '₳' },
  { symbol: 'DOT', name: 'Polkadot', price: 7.82, change: -0.15, changePercent: -1.88, type: 'crypto', icon: '●' },
  { symbol: 'AVAX', name: 'Avalanche', price: 38.45, change: 1.23, changePercent: 3.30, type: 'crypto', icon: '🔺' },
];

const generateChartData = (basePrice: number, isPositive: boolean) => {
  const data = [];
  let price = basePrice * (isPositive ? 0.92 : 1.08);
  const trend = isPositive ? 1.003 : 0.997;
  
  for (let i = 0; i < 30; i++) {
    const variation = (Math.random() - 0.5) * basePrice * 0.02;
    price = price * trend + variation;
    data.push({
      time: `Day ${i + 1}`,
      price: Math.max(0, price)
    });
  }
  return data;
};

export const useMarketData = () => {
  const [stocks, setStocks] = useState<MarketAsset[]>(mockStocks);
  const [cryptos, setCryptos] = useState<MarketAsset[]>(mockCryptos);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  const [chartData, setChartData] = useState<{ time: string; price: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Set default selected asset
      setSelectedAsset(mockStocks[0]);
      setChartData(generateChartData(mockStocks[0].price, mockStocks[0].change >= 0));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => {
        const priceChange = (Math.random() - 0.5) * stock.price * 0.002;
        const newPrice = stock.price + priceChange;
        const newChange = stock.change + priceChange;
        return {
          ...stock,
          price: Math.max(0, newPrice),
          change: newChange,
          changePercent: (newChange / (stock.price - stock.change)) * 100
        };
      }));

      setCryptos(prev => prev.map(crypto => {
        const priceChange = (Math.random() - 0.5) * crypto.price * 0.005;
        const newPrice = crypto.price + priceChange;
        const newChange = crypto.change + priceChange;
        return {
          ...crypto,
          price: Math.max(0, newPrice),
          change: newChange,
          changePercent: (newChange / (crypto.price - crypto.change)) * 100
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleWatchlist = (symbol: string) => {
    setWatchlist(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const selectAsset = (symbol: string) => {
    const asset = [...stocks, ...cryptos].find(a => a.symbol === symbol);
    if (asset) {
      setSelectedAsset(asset);
      setChartData(generateChartData(asset.price, asset.change >= 0));
    }
  };

  const getWatchlistItems = () => {
    const allAssets = [...stocks, ...cryptos];
    return allAssets.filter(asset => watchlist.includes(asset.symbol));
  };

  return {
    stocks,
    cryptos,
    watchlist,
    selectedAsset,
    chartData,
    isLoading,
    toggleWatchlist,
    selectAsset,
    getWatchlistItems,
    isWatchlisted: (symbol: string) => watchlist.includes(symbol)
  };
};
