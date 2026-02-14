import { useState } from 'react';
import { cancelOrder } from '../api';
import type { PlacedOrder } from '../types';

interface MyOrdersProps {
  orders: PlacedOrder[];
  onRemove: (orderId: string) => void;
}

export function MyOrders({ orders, onRemove }: MyOrdersProps) {
  const [cancelling, setCancelling] = useState<string | null>(null);

  async function handleCancel(orderId: string) {
    setCancelling(orderId);
    try {
      await cancelOrder(orderId);
      onRemove(orderId);
    } catch {
      setCancelling(null);
    }
  }

  if (orders.length === 0) return null;

  return (
    <div className="my-orders">
      <h3>Open orders</h3>
      <div className="my-orders-list">
        {orders.map((o) => (
          <div key={o.order_id} className="my-order-row">
            <span className={`side ${o.side.toLowerCase()}`}>{o.side}</span>
            <span>{o.price}</span>
            <span>{o.quantity}</span>
            <span className="order-id">#{o.order_id}</span>
            <button
              type="button"
              className="cancel-btn"
              disabled={cancelling === o.order_id}
              onClick={() => handleCancel(o.order_id)}
            >
              {cancelling === o.order_id ? '…' : 'Cancel'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
