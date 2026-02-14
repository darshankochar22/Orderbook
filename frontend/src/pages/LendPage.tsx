import './GenericPage.css';

export function LendPage() {
  return (
    <div className="generic-page">
      <h1>Lend</h1>
      <p className="page-desc">Lend assets and earn yield. Use as collateral for trading.</p>
      <div className="page-card">
        <div className="page-empty">
          <p>Lend markets will appear here.</p>
          <p className="muted">Connect your wallet or sign up to get started.</p>
        </div>
      </div>
    </div>
  );
}
