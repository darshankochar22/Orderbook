interface ChartPlaceholderProps {
  marketName: string;
}

export function ChartPlaceholder({ marketName }: ChartPlaceholderProps) {
  return (
    <div className="chart-panel">
      <div className="chart-tabs">
        <span className="chart-tab active">Chart</span>
        <span className="chart-tab">Depth</span>
        <span className="chart-tab">Margin</span>
        <span className="chart-tab">Funding</span>
        <span className="chart-tab">Market Info</span>
      </div>
      <div className="chart-toolbar">
        <span className="chart-timeframe active">1h</span>
        <span className="chart-timeframe">1d</span>
        <span className="chart-timeframe">1w</span>
      </div>
      <div className="chart-area">
        <div className="chart-placeholder-inner">
          <span className="chart-placeholder-label">{marketName} · Chart</span>
          <span className="chart-placeholder-hint">Chart will connect to live data later</span>
        </div>
      </div>
    </div>
  );
}
