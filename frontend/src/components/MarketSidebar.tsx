import { TokenLogo } from './TokenLogo';
import type { MarketStats } from '../mockData';

interface MarketSidebarProps {
  marketName: string;
  symbol: string;
  stats: MarketStats;
  onMarketSelect: () => void;
}

function formatVol(n: number) {
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return n.toLocaleString();
}

export function MarketSidebar({ marketName, symbol, stats, onMarketSelect }: MarketSidebarProps) {
  const isPositive = stats.change24hPct >= 0;

  return (
    <div className="market-sidebar">
      <button type="button" className="market-selector" onClick={onMarketSelect}>
        <TokenLogo symbol={symbol} size={24} />
        <span className="market-selector-name">{marketName}</span>
        <span className="market-selector-arrow">▾</span>
      </button>
      <div className="market-price-main">{stats.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
      <div className="market-price-sub">{stats.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
      <div className="market-stats-grid">
        <div className="market-stat">
          <span className="label">Index Price</span>
          <span className="value">{stats.indexPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="market-stat">
          <span className="label">24H Change</span>
          <span className={`value ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '+' : ''}{stats.change24h.toFixed(2)} ({isPositive ? '+' : ''}{stats.change24hPct}%)
          </span>
        </div>
        <div className="market-stat">
          <span className="label">1H Funding / Countdown</span>
          <span className="value negative">{stats.funding1h}% / 00:33:32</span>
        </div>
        <div className="market-stat">
          <span className="label">24H High</span>
          <span className="value">{stats.high24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="market-stat">
          <span className="label">24H Low</span>
          <span className="value">{stats.low24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="market-stat">
          <span className="label">24H Volume (USD)</span>
          <span className="value">{formatVol(stats.volume24h)}</span>
        </div>
        <div className="market-stat">
          <span className="label">Open Interest</span>
          <span className="value">{formatVol(stats.openInterest)}</span>
        </div>
      </div>
    </div>
  );
}
