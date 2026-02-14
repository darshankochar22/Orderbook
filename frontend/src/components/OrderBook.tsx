import { useState } from 'react';
import type { Depth } from '../types';
import { MOCK_TRADES, getMockDepth } from '../mockData';

interface OrderBookProps {
  depth: Depth | null;
  loading: boolean;
  midPrice?: number;
}

function formatQty(n: number) {
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return String(n);
}

export function OrderBook({ depth, loading, midPrice }: OrderBookProps) {
  const [tab, setTab] = useState<'book' | 'trades'>('book');

  const effectiveDepth: Depth | null =
    depth && (depth.bids.length > 0 || depth.asks.length > 0)
      ? depth
      : midPrice != null && midPrice > 0
        ? getMockDepth(midPrice)
        : null;
  const maxBidQty = effectiveDepth?.bids.length ? Math.max(...effectiveDepth.bids.map(([, q]) => q)) : 0;
  const maxAskQty = effectiveDepth?.asks.length ? Math.max(...effectiveDepth.asks.map(([, q]) => q)) : 0;
  const maxQty = Math.max(maxBidQty, maxAskQty, 1);
  const hasDepth = effectiveDepth != null;

  return (
    <div className="orderbook-panel-inner">
      <div className="orderbook-tabs">
        <button type="button" className={tab === 'book' ? 'active' : ''} onClick={() => setTab('book')}>
          Book
        </button>
        <button type="button" className={tab === 'trades' ? 'active' : ''} onClick={() => setTab('trades')}>
          Trades
        </button>
      </div>

      {tab === 'trades' ? (
        <div className="trades-list">
          <div className="orderbook-header three-cols">
            <span>Price (USD)</span>
            <span>Size</span>
            <span>Time</span>
          </div>
          {MOCK_TRADES.map((t) => (
            <div key={t.id} className="orderbook-row three-cols">
              <span className={`price ${t.side.toLowerCase()}`}>{t.price.toFixed(2)}</span>
              <span className="size">{t.qty}</span>
              <span className="time">{t.time}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="orderbook">
          <div className="orderbook-header three-cols">
            <span>Price (USD)</span>
            <span>Size</span>
            <span>Total</span>
          </div>
          {loading ? (
            <div className="orderbook-loading">Loading depth…</div>
          ) : !hasDepth ? (
            <div className="orderbook-loading orderbook-empty">No price data yet.</div>
          ) : (
            <>
              <div className="orderbook-side asks">
                {[...(effectiveDepth!.asks || [])].slice(0, 10).map(([price, qty], i) => (
                  <div
                    key={`a-${i}`}
                    className="orderbook-row three-cols"
                    style={{ ['--bar' as string]: `${(qty / maxQty) * 100}%` }}
                  >
                    <span className="price sell">{price.toLocaleString()}</span>
                    <span className="size">{formatQty(qty)}</span>
                    <span className="total">{formatQty(price * qty)}</span>
                    <div className="depth-bar ask-bar" />
                  </div>
                ))}
              </div>
              {effectiveDepth!.bids[0] && effectiveDepth!.asks[0] && (
                <div className="orderbook-spread">
                  <span>{midPrice ?? ((effectiveDepth!.bids[0][0] + effectiveDepth!.asks[0][0]) / 2).toFixed(2)}</span>
                </div>
              )}
              <div className="orderbook-side bids">
                {[...(effectiveDepth!.bids || [])].slice(0, 10).map(([price, qty], i) => (
                  <div
                    key={`b-${i}`}
                    className="orderbook-row three-cols"
                    style={{ ['--bar' as string]: `${(qty / maxQty) * 100}%` }}
                  >
                    <span className="price buy">{price.toLocaleString()}</span>
                    <span className="size">{formatQty(qty)}</span>
                    <span className="total">{formatQty(price * qty)}</span>
                    <div className="depth-bar bid-bar" />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
