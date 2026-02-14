import type { MarketStats } from '../mockData';

interface MarketInfoViewProps {
  marketName: string;
  stats: MarketStats;
}

function formatVol(n: number) {
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return n.toLocaleString();
}

export function MarketInfoView({ marketName, stats }: MarketInfoViewProps) {
  const isPositive = stats.change24hPct >= 0;

  return (
    <div className="center-tab-content">
      <h3 className="center-tab-title">Market Info · {marketName}</h3>
      <div className="center-tab-card">
        <div className="center-tab-row">
          <span>Index Price</span>
          <span>{stats.indexPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="center-tab-row">
          <span>24H Change</span>
          <span className={isPositive ? 'positive' : 'negative'}>
            {isPositive ? '+' : ''}{stats.change24h.toFixed(2)} ({isPositive ? '+' : ''}{stats.change24hPct}%)
          </span>
        </div>
        <div className="center-tab-row">
          <span>24H High</span>
          <span>{stats.high24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="center-tab-row">
          <span>24H Low</span>
          <span>{stats.low24h.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="center-tab-row">
          <span>24H Volume (USD)</span>
          <span>{formatVol(stats.volume24h)}</span>
        </div>
        <div className="center-tab-row">
          <span>Open Interest</span>
          <span>{formatVol(stats.openInterest)}</span>
        </div>
      </div>
    </div>
  );
}
