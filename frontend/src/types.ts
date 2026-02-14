export type Side = 'Buy' | 'Sell';

export interface Depth {
  bids: [number, number][];
  asks: [number, number][];
  last_update_id: string;
}

export interface CreateOrderResponse {
  order_id: string;
}

export interface DeleteOrderResponse {
  filled_qty: number;
  average_price: number;
}

export interface PlacedOrder {
  order_id: string;
  side: Side;
  price: number;
  quantity: number;
  createdAt: number;
}
