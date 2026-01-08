import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { StockCard } from "@/components/market/StockCard";
import { CryptoCard } from "@/components/market/CryptoCard";
import { AssetChart } from "@/components/market/AssetChart";
import { Watchlist } from "@/components/market/Watchlist";
import { useMarketData } from "@/hooks/useMarketData";
import { Search, TrendingUp, Bitcoin, BarChart3 } from "lucide-react";

const Market = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'stocks' | 'crypto'>('stocks');
  const [searchQuery, setSearchQuery] = useState('');
  
  const {
    stocks,
    cryptos,
    selectedAsset,
    chartData,
    isLoading,
    toggleWatchlist,
    selectAsset,
    getWatchlistItems,
    isWatchlisted
  } = useMarketData();

  const filteredStocks = stocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCryptos = cryptos.filter(crypto => 
    crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crypto.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Market</h1>
          <p className="text-muted-foreground">Real-time prices and market insights</p>
        </div>

        {/* Search and Tabs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search stocks or crypto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
          <div className="flex bg-secondary rounded-xl p-1">
            <button
              onClick={() => setActiveTab('stocks')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'stocks' 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Stocks
            </button>
            <button
              onClick={() => setActiveTab('crypto')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'crypto' 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Bitcoin className="w-4 h-4" />
              Crypto
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Selected Asset Chart */}
            {selectedAsset && (
              <AssetChart
                symbol={selectedAsset.symbol}
                name={selectedAsset.name}
                currentPrice={selectedAsset.price}
                change={selectedAsset.change}
                changePercent={selectedAsset.changePercent}
                data={chartData}
              />
            )}

            {/* Asset Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">
                  {activeTab === 'stocks' ? 'Popular Stocks' : 'Top Cryptocurrencies'}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeTab === 'stocks' ? (
                  filteredStocks.map((stock) => (
                    <div key={stock.symbol} onClick={() => selectAsset(stock.symbol)}>
                      <StockCard
                        symbol={stock.symbol}
                        name={stock.name}
                        price={stock.price}
                        change={stock.change}
                        changePercent={stock.changePercent}
                        isWatchlisted={isWatchlisted(stock.symbol)}
                        onToggleWatchlist={() => toggleWatchlist(stock.symbol)}
                      />
                    </div>
                  ))
                ) : (
                  filteredCryptos.map((crypto) => (
                    <div key={crypto.symbol} onClick={() => selectAsset(crypto.symbol)}>
                      <CryptoCard
                        symbol={crypto.symbol}
                        name={crypto.name}
                        price={crypto.price}
                        change={crypto.change}
                        changePercent={crypto.changePercent}
                        icon={crypto.icon || '🪙'}
                        isWatchlisted={isWatchlisted(crypto.symbol)}
                        onToggleWatchlist={() => toggleWatchlist(crypto.symbol)}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Watchlist */}
          <div className="xl:col-span-1">
            <Watchlist
              items={getWatchlistItems()}
              onRemove={toggleWatchlist}
              onSelect={selectAsset}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Market;
