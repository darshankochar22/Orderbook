import { useState } from 'react';
import { TradingChart } from './TradingChart';
import { ChartDepthView } from './ChartDepthView';
import { MarginView } from './MarginView';
import { FundingView } from './FundingView';
import { MarketInfoView } from './MarketInfoView';
import type { Depth } from '../types';
import type { MarketStats } from '../mockData';

type CenterTab = 'chart' | 'depth' | 'margin' | 'funding' | 'marketinfo';

const TABS: { id: CenterTab; label: string }[] = [
  { id: 'chart', label: 'Chart' },
  { id: 'depth', label: 'Depth' },
  { id: 'margin', label: 'Margin' },
  { id: 'funding', label: 'Funding' },
  { id: 'marketinfo', label: 'Market Info' },
];

interface CenterPanelProps {
  symbol: string;
  marketName: string;
  depth: Depth | null;
  midPrice: number;
  marketStats: MarketStats;
}

export function CenterPanel({ symbol, marketName, depth, midPrice, marketStats }: CenterPanelProps) {
  const [tab, setTab] = useState<CenterTab>('chart');

  return (
    <div className="chart-panel">
      <div className="chart-tabs">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`chart-tab ${tab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'chart' && <TradingChart symbol={symbol} />}
      {tab === 'depth' && <ChartDepthView depth={depth} midPrice={midPrice} />}
      {tab === 'margin' && <MarginView marketName={marketName} />}
      {tab === 'funding' && <FundingView marketName={marketName} />}
      {tab === 'marketinfo' && <MarketInfoView marketName={marketName} stats={marketStats} />}
    </div>
  );
}

