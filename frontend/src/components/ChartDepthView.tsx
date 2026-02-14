import type { Depth } from '../types';
import { getMockDepth } from '../mockData';

interface ChartDepthViewProps {
  depth: Depth | null;
  midPrice: number;
}

export function ChartDepthView({ depth, midPrice }: ChartDepthViewProps) {
  const effective = depth && (depth.bids.length > 0 || depth.asks.length > 0)
    ? depth
    : midPrice > 0 ? getMockDepth(midPrice) : getMockDepth(100);
  const bids = effective.bids;
  const asks = effective.asks;
  const maxBid = bids.length ? Math.max(...bids.map(([, q]) => q)) : 1;
  const maxAsk = asks.length ? Math.max(...asks.map(([, q]) => q)) : 1;

  return (
    <div className="depth-chart-view">
      <div className="depth-chart-bars">
        <div className="depth-side asks">
          {asks.slice(0, 15).reverse().map(([price, qty], i) => (
            <div key={`a-${i}`} className="depth-bar-row">
              <div
                className="depth-fill ask"
                style={{ width: `${(qty / maxAsk) * 100}%` }}
              />
              <span className="depth-price sell">{price.toFixed(2)}</span>
              <span className="depth-qty">{qty}</span>
            </div>
          ))}
        </div>
        <div className="depth-mid">{midPrice.toFixed(2)}</div>
        <div className="depth-side bids">
          {bids.slice(0, 15).map(([price, qty], i) => (
            <div key={`b-${i}`} className="depth-bar-row">
              <div
                className="depth-fill bid"
                style={{ width: `${(qty / maxBid) * 100}%` }}
              />
              <span className="depth-price buy">{price.toFixed(2)}</span>
              <span className="depth-qty">{qty}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
