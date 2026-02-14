interface FundingViewProps {
  marketName: string;
}

export function FundingView({ marketName }: FundingViewProps) {
  return (
    <div className="center-tab-content">
      <h3 className="center-tab-title">Funding</h3>
      <div className="center-tab-card">
        <div className="center-tab-row">
          <span>Current funding rate (1H)</span>
          <span className="negative">-0.0024%</span>
        </div>
        <div className="center-tab-row">
          <span>Next funding in</span>
          <span>00:33:32</span>
        </div>
        <div className="center-tab-row">
          <span>Predicted funding</span>
          <span>—</span>
        </div>
        <p className="center-tab-hint">Funding rate for {marketName} – paid every hour.</p>
      </div>
    </div>
  );
}
