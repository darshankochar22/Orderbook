/** Mock data – replace with real API later */

/** CoinGecko CDN – free, no key. Small size for lists/tables. */
const LOGOS: Record<string, string> = {
  BTC: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
  ETH: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
  SOL: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
  BNB: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png',
  XRP: 'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png',
  DOGE: 'https://assets.coingecko.com/coins/images/5/small/dogecoin.png',
  AVAX: 'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png',
  LINK: 'https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png',
  DOT: 'https://assets.coingecko.com/coins/images/12171/small/polkadot.png',
  MKT: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
};

export interface MarketOption {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h?: number;
  openInterest?: number;
  logo?: string;
}

export function getMarketLogo(symbol: string): string {
  return LOGOS[symbol] ?? LOGOS.MKT;
}

export const MOCK_MARKETS: MarketOption[] = [
  { id: 'BTC-PERP', name: 'BTC-PERP', symbol: 'BTC', price: 69807, change24h: 1.54, volume24h: 377_300_000, openInterest: 90_000_000, logo: LOGOS.BTC },
  { id: 'ETH-PERP', name: 'ETH-PERP', symbol: 'ETH', price: 2083, change24h: -0.82, volume24h: 69_400_000, openInterest: 44_000_000, logo: LOGOS.ETH },
  { id: 'SOL-PERP', name: 'SOL-PERP', symbol: 'SOL', price: 87.82, change24h: 3.98, volume24h: 44_755_328, openInterest: 500_864, logo: LOGOS.SOL },
  { id: 'BNB-PERP', name: 'BNB-PERP', symbol: 'BNB', price: 631, change24h: -0.31, volume24h: 44_600_000, openInterest: 12_000_000, logo: LOGOS.BNB },
  { id: 'XRP-PERP', name: 'XRP-PERP', symbol: 'XRP', price: 1.49, change24h: 6.07, volume24h: 5_800_000, openInterest: 2_100_000, logo: LOGOS.XRP },
  { id: 'DOGE-PERP', name: 'DOGE-PERP', symbol: 'DOGE', price: 0.36, change24h: -2.15, volume24h: 731_000, openInterest: 420_000, logo: LOGOS.DOGE },
  { id: 'AVAX-PERP', name: 'AVAX-PERP', symbol: 'AVAX', price: 31.2, change24h: 4.1, volume24h: 2_100_000, openInterest: 180_000, logo: LOGOS.AVAX },
  { id: 'LINK-PERP', name: 'LINK-PERP', symbol: 'LINK', price: 12.8, change24h: -1.2, volume24h: 890_000, openInterest: 95_000, logo: LOGOS.LINK },
  { id: 'DOT-PERP', name: 'DOT-PERP', symbol: 'DOT', price: 5.2, change24h: 1.8, volume24h: 420_000, openInterest: 72_000, logo: LOGOS.DOT },
  { id: 'Market', name: 'Market', symbol: 'MKT', price: 100, change24h: 0, volume24h: 0, openInterest: 0, logo: LOGOS.MKT },
];

/** For home page: New, Top Movers, Popular sections (subset of markets) */
export const MOCK_NEW_MARKETS = MOCK_MARKETS.filter((m) => ['AVAX-PERP', 'LINK-PERP', 'DOT-PERP'].includes(m.id));
export const MOCK_TOP_MOVERS = [...MOCK_MARKETS].sort((a, b) => Math.abs(b.change24h) - Math.abs(a.change24h)).slice(0, 5);
export const MOCK_POPULAR = MOCK_MARKETS.filter((m) => ['BTC-PERP', 'ETH-PERP', 'SOL-PERP', 'BNB-PERP', 'XRP-PERP', 'DOGE-PERP'].includes(m.id));

/** Full table for Spot/Futures/Lend tabs (Futures = all PERP) */
export const MOCK_TABLE_MARKETS = MOCK_MARKETS;

export interface MarketStats {
  price: number;
  indexPrice: number;
  change24h: number;
  change24hPct: number;
  funding1h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  openInterest: number;
}

export function getMockMarketStats(marketId: string, livePrice?: number): MarketStats {
  const m = MOCK_MARKETS.find((x) => x.id === marketId) ?? MOCK_MARKETS[0];
  const price = livePrice ?? m.price;
  return {
    price,
    indexPrice: price * 1.0007,
    change24h: price * (m.change24h / 100),
    change24hPct: m.change24h,
    funding1h: -0.0024,
    high24h: price * 1.01,
    low24h: price * 0.98,
    volume24h: m.volume24h ?? 44755328,
    openInterest: m.openInterest ?? 500864,
  };
}

export function getMarketById(marketId: string): MarketOption | undefined {
  return MOCK_MARKETS.find((m) => m.id === marketId);
}

export interface MockTrade {
  id: string;
  price: number;
  qty: number;
  side: 'Buy' | 'Sell';
  time: string;
}

export const MOCK_TRADES: MockTrade[] = [
  { id: '1', price: 87.92, qty: 120, side: 'Sell', time: '20:26:27' },
  { id: '2', price: 87.81, qty: 85, side: 'Buy', time: '20:26:26' },
  { id: '3', price: 87.90, qty: 200, side: 'Sell', time: '20:26:25' },
  { id: '4', price: 87.80, qty: 50, side: 'Buy', time: '20:26:24' },
  { id: '5', price: 87.91, qty: 310, side: 'Sell', time: '20:26:23' },
  { id: '6', price: 87.79, qty: 90, side: 'Buy', time: '20:26:22' },
];

export const MOCK_BALANCES = [
  { asset: 'USD', balance: 0, available: 0 },
  { asset: 'SOL', balance: 0, available: 0 },
];

export const MOCK_POSITIONS: { market: string; side: string; size: number; entryPrice: number; pnl: number }[] = [
  { market: 'SOL-PERP', side: 'Long', size: 10, entryPrice: 86.5, pnl: 13.2 },
  { market: 'ETH-PERP', side: 'Short', size: 2, entryPrice: 2100, pnl: -34 },
  { market: 'BTC-PERP', side: 'Long', size: 0.1, entryPrice: 70100, pnl: -29.3 },
];

/** Mock order book depth when live book is empty – so the space is never wasted. Deterministic from price. */
export function getMockDepth(midPrice: number): import('./types').Depth {
  const step = midPrice >= 100 ? Math.max(1, Math.floor(midPrice * 0.001)) : midPrice >= 1 ? 0.01 : 0.001;
  const seed = Math.floor(midPrice * 1000) % 1000;
  const bids: [number, number][] = [];
  const asks: [number, number][] = [];
  for (let i = 1; i <= 12; i++) {
    const bp = Math.round((midPrice - step * i) / step) * step;
    const ap = Math.round((midPrice + step * i) / step) * step;
    const bq = 50 + ((seed + i * 17) % 200);
    const aq = 50 + ((seed + i * 31) % 200);
    bids.push([bp, bq]);
    asks.push([ap, aq]);
  }
  bids.sort((a, b) => b[0] - a[0]);
  asks.sort((a, b) => a[0] - b[0]);
  return { bids, asks, last_update_id: '0' };
}

/** Hero slides – each dot shows a different promo with its own image */
export const MOCK_HERO_SLIDES = [
  {
    title: 'Earn 5.69% APY on your SOL collateral',
    subtitle: 'Lend SOL to earn staking yield + lending yield, and use as collateral.',
    cta: 'Lend SOL',
    imageUrl: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
  },
  {
    title: 'Earn yield on your ETH',
    subtitle: 'Lend ETH to earn staking yield and use as collateral for trading.',
    cta: 'Lend ETH',
    imageUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
  },
  {
    title: 'Grow your BTC while you trade',
    subtitle: 'Lend Bitcoin to earn yield and keep it as margin collateral.',
    cta: 'Lend BTC',
    imageUrl: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
  },
  {
    title: 'Wire transfers are live',
    subtitle: 'Deposit and withdraw USD with no fees.',
    cta: 'Deposit',
    imageUrl: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png',
  },
  {
    title: 'Lend USD. Earn APY.',
    subtitle: 'Lend USD to earn yield while using as collateral for trading.',
    cta: 'Lend USD',
    imageUrl: 'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png',
  },
];

/** Legacy single hero (first slide) */
export const MOCK_HERO = MOCK_HERO_SLIDES[0];
