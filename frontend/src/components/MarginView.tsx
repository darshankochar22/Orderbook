interface MarginViewProps {
  marketName: string;
}

export function MarginView({ marketName }: MarginViewProps) {
  return (
    <div className="center-tab-content">
      <h3 className="center-tab-title">Margin</h3>
      <div className="center-tab-card">
        <div className="center-tab-row">
          <span>Maintenance Margin</span>
          <span>—</span>
        </div>
        <div className="center-tab-row">
          <span>Initial Margin</span>
          <span>—</span>
        </div>
        <div className="center-tab-row">
          <span>Margin Ratio</span>
          <span>—</span>
        </div>
        <p className="center-tab-hint">Open a position on {marketName} to see margin details.</p>
      </div>
    </div>
  );
}
