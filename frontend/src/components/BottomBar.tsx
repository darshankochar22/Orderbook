import { useState } from 'react';
import { MOCK_BALANCES, MOCK_POSITIONS } from '../mockData';

const TABS = [
  'Balances',
  'Positions',
  'Borrows',
  'Open Orders',
  'TWAP',
  'Fill History',
  'Order History',
  'Position History',
] as const;

export function BottomBar() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Balances');

  return (
    <div className="bottom-bar">
      <div className="bottom-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="bottom-content">
        {activeTab === 'Balances' && (
          <div className="bottom-table">
            <div className="bottom-row header">
              <span>Asset</span>
              <span>Balance</span>
              <span>Available</span>
            </div>
            {MOCK_BALANCES.map((b) => (
              <div key={b.asset} className="bottom-row">
                <span>{b.asset}</span>
                <span>{b.balance.toFixed(2)}</span>
                <span>{b.available.toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Positions' && (
          <div className="bottom-table">
            {MOCK_POSITIONS.length === 0 ? (
              <div className="bottom-empty">No open positions</div>
            ) : (
              <>
                <div className="bottom-row header positions-cols">
                  <span>Market</span>
                  <span>Side</span>
                  <span>Size</span>
                  <span>Entry</span>
                  <span>PnL</span>
                </div>
                {MOCK_POSITIONS.map((p, i) => (
                  <div key={i} className="bottom-row positions-cols">
                    <span>{p.market}</span>
                    <span>{p.side}</span>
                    <span>{p.size}</span>
                    <span>{p.entryPrice}</span>
                    <span className={p.pnl >= 0 ? 'positive' : 'negative'}>
                      {p.pnl >= 0 ? '+' : ''}{p.pnl.toFixed(2)}
                    </span>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
        {activeTab === 'Borrows' && (
          <div className="bottom-empty">No active borrows</div>
        )}
        {activeTab === 'Open Orders' && (
          <div className="bottom-empty">Open orders appear here when you place limit orders.</div>
        )}
        {activeTab === 'TWAP' && (
          <div className="bottom-empty">No TWAP orders</div>
        )}
        {activeTab === 'Fill History' && (
          <div className="bottom-empty">No fills yet</div>
        )}
        {activeTab === 'Order History' && (
          <div className="bottom-empty">No order history</div>
        )}
        {activeTab === 'Position History' && (
          <div className="bottom-empty">No position history</div>
        )}
      </div>
    </div>
  );
}
