import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MarketSidebar } from '../components/MarketSidebar';
import { TokenLogo } from '../components/TokenLogo';
import { CenterPanel } from '../components/CenterPanel';
import { OrderBook } from '../components/OrderBook';
import { PlaceOrderForm } from '../components/PlaceOrderForm';
import { MyOrders } from '../components/MyOrders';
import { BottomBar } from '../components/BottomBar';
import { fetchDepth } from '../api';
import { MOCK_MARKETS, getMockMarketStats, getMarketById } from '../mockData';
import type { Depth } from '../types';
import type { PlacedOrder } from '../types';
import '../App.css';

const POLL_MS = 1000;

export function TradePage() {
  const { marketId } = useParams<{ marketId: string }>();
  const [depth, setDepth] = useState<Depth | null>(null);
  const [depthLoading, setDepthLoading] = useState(true);
  const [orders, setOrders] = useState<PlacedOrder[]>([]);
  const [marketDropdownOpen, setMarketDropdownOpen] = useState(false);

  const market = marketId ? getMarketById(marketId) : null;
  if (marketId && !market) {
    return <Navigate to="/trade/SOL-PERP" replace />;
  }
  const selectedMarketId = market?.id ?? MOCK_MARKETS[0].id;
  const selectedMarket = getMarketById(selectedMarketId) ?? MOCK_MARKETS[0];

  const midPrice =
    depth?.bids[0] && depth?.asks[0]
      ? (depth.bids[0][0] + depth.asks[0][0]) / 2
      : selectedMarket.price;
  const marketStats = getMockMarketStats(selectedMarketId, midPrice);

  const refreshDepth = useCallback(async () => {
    try {
      const d = await fetchDepth();
      setDepth(d);
    } catch {
      setDepth(null);
    } finally {
      setDepthLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshDepth();
    const id = setInterval(refreshDepth, POLL_MS);
    return () => clearInterval(id);
  }, [refreshDepth]);

  function handleOrderPlaced(order: PlacedOrder) {
    setOrders((prev) => [order, ...prev].slice(0, 50));
  }

  function handleRemoveOrder(orderId: string) {
    setOrders((prev) => prev.filter((o) => o.order_id !== orderId));
  }

  return (
    <main className="main">
        <div className="trading-layout">
          <aside className="left-sidebar">
            <MarketSidebar
              marketName={selectedMarket.name}
              symbol={selectedMarket.symbol}
              stats={marketStats}
              onMarketSelect={() => setMarketDropdownOpen((o) => !o)}
            />
            {marketDropdownOpen && (
              <div className="market-dropdown">
                {MOCK_MARKETS.map((m) => (
                  <Link
                    key={m.id}
                    to={`/trade/${m.id}`}
                    className={`market-dropdown-item ${selectedMarketId === m.id ? 'active' : ''}`}
                    onClick={() => setMarketDropdownOpen(false)}
                  >
                    <TokenLogo symbol={m.symbol} size={20} />
                    <span>{m.name}</span>
                    <span className={m.change24h >= 0 ? 'positive' : 'negative'}>
                      {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </aside>
          <div className="center-area">
            <CenterPanel
              symbol={selectedMarket.symbol}
              marketName={selectedMarket.name}
              depth={depth}
              midPrice={midPrice}
              marketStats={marketStats}
            />
          </div>
          <div className="right-panel">
            <div className="orderbook-panel">
              <OrderBook depth={depth} loading={depthLoading} midPrice={midPrice} />
            </div>
            <div className="form-panel">
              <PlaceOrderForm onOrderPlaced={handleOrderPlaced} defaultPrice={midPrice} />
              <MyOrders orders={orders} onRemove={handleRemoveOrder} />
            </div>
          </div>
        </div>
        <BottomBar />
    </main>
  );
}
