/**
 * Binance public API – no key required.
 * Docs: https://binance-docs.github.io/apidocs/spot/en/#kline-candlestick-data
 */

const BINANCE_BASE = 'https://api.binance.com/api/v3';

/** Map our market symbol to Binance spot symbol (USDT pair) */
export function toBinanceSymbol(symbol: string): string {
  if (symbol === 'MKT') return 'SOLUSDT';
  return `${symbol}USDT`;
}

export type KlineInterval = '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '8h' | '12h' | '1d' | '3d' | '1w';

export interface OHLC {
  time: number; // unix seconds (UTCTimestamp for lightweight-charts)
  open: number;
  high: number;
  low: number;
  close: number;
}

export async function fetchKlines(
  symbol: string,
  interval: KlineInterval = '1h',
  limit = 200
): Promise<OHLC[]> {
  const binanceSymbol = toBinanceSymbol(symbol);
  const url = `${BINANCE_BASE}/klines?symbol=${binanceSymbol}&interval=${interval}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch chart data');
  const raw: [number, string, string, string, string, number, ...unknown[]][] = await res.json();
  return raw.map(([openTime, open, high, low, close]) => ({
    time: Math.floor(openTime / 1000) as number,
    open: parseFloat(open),
    high: parseFloat(high),
    low: parseFloat(low),
    close: parseFloat(close),
  }));
}
