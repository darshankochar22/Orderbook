const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8080';

export async function fetchDepth(): Promise<import('./types').Depth> {
  const res = await fetch(`${API_BASE}/depth`);
  if (!res.ok) throw new Error('Failed to fetch depth');
  return res.json();
}

export async function createOrder(
  price: number,
  quantity: number,
  user_id: number,
  side: 'Buy' | 'Sell'
): Promise<import('./types').CreateOrderResponse> {
  const res = await fetch(`${API_BASE}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ price, quantity, user_id, side }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || 'Failed to create order');
  }
  return res.json();
}

export async function cancelOrder(order_id: string): Promise<import('./types').DeleteOrderResponse> {
  const res = await fetch(`${API_BASE}/order`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id }),
  });
  if (!res.ok) {
    if (res.status === 404) throw new Error('Order not found');
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || 'Failed to cancel order');
  }
  return res.json();
}
