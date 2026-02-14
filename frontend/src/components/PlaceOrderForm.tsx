import { useState } from 'react';
import type { Side } from '../types';
import { createOrder } from '../api';
import type { PlacedOrder } from '../types';

const DEFAULT_USER_ID = 1;

interface PlaceOrderFormProps {
  onOrderPlaced: (order: PlacedOrder) => void;
  defaultPrice?: number;
}

export function PlaceOrderForm({ onOrderPlaced, defaultPrice = 0 }: PlaceOrderFormProps) {
  const [side, setSide] = useState<Side>('Buy');
  const [orderType, setOrderType] = useState<'Limit' | 'Market'>('Limit');
  const [price, setPrice] = useState(defaultPrice ? String(defaultPrice) : '');
  const [quantity, setQuantity] = useState('');
  const [userId, setUserId] = useState(String(DEFAULT_USER_ID));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [postOnly, setPostOnly] = useState(false);
  const [ioc, setIoc] = useState(false);

  const p = parseFloat(price) || 0;
  const q = parseFloat(quantity) || 0;
  const orderValue = p * q;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const p = parseFloat(price) || 0;
    const qInt = parseInt(quantity, 10);
    const uid = parseInt(userId, 10);
    if (orderType === 'Limit' && (!Number.isFinite(p) || p <= 0)) {
      setError('Enter a valid price for limit order');
      return;
    }
    if (!Number.isFinite(qInt) || qInt <= 0 || !Number.isFinite(uid) || uid <= 0) {
      setError('Invalid quantity or user ID');
      return;
    }
    if (orderType === 'Market') {
      setError('Market orders: use limit orders with current backend');
      return;
    }
    const usePrice = Math.round(p);
    if (usePrice <= 0) {
      setError('Enter a valid price');
      return;
    }
    setLoading(true);
    try {
      const { order_id } = await createOrder(usePrice, qInt, uid, side);
      onOrderPlaced({
        order_id,
        side,
        price: usePrice,
        quantity: qInt,
        createdAt: Date.now(),
      });
      setQuantity('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="place-order">
      <div className="place-order-action-tabs">
        <button
          type="button"
          className={`action-tab buy ${side === 'Buy' ? 'active' : ''}`}
          onClick={() => setSide('Buy')}
        >
          Buy / Long
        </button>
        <button
          type="button"
          className={`action-tab sell ${side === 'Sell' ? 'active' : ''}`}
          onClick={() => setSide('Sell')}
        >
          Sell / Short
        </button>
      </div>
      <div className="place-order-type">
        <button
          type="button"
          className={orderType === 'Limit' ? 'active' : ''}
          onClick={() => setOrderType('Limit')}
        >
          Limit
        </button>
        <button
          type="button"
          className={orderType === 'Market' ? 'active' : ''}
          onClick={() => setOrderType('Market')}
        >
          Market
        </button>
      </div>
      <div className="place-order-equity">
        <span className="label">Available equity</span>
        <span className="value">$0.00</span>
      </div>
      <form onSubmit={handleSubmit}>
        {orderType === 'Limit' && (
          <label>
            Price
            <div className="input-wrap">
              <span className="input-prefix">$</span>
              <input
                type="number"
                min={0}
                step="any"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
              />
              <span className="input-actions">
                <button type="button">Mid</button>
                <button type="button">BBO</button>
              </span>
            </div>
          </label>
        )}
        <label>
          Quantity
          <div className="input-wrap">
            <input
              type="number"
              min={0}
              step="any"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0"
            />
          </div>
        </label>
        <label>
          Order Value
          <div className="input-wrap">
            <span className="input-prefix">$</span>
            <input type="text" readOnly value={orderValue > 0 ? orderValue.toFixed(2) : '0'} />
          </div>
        </label>
        <div className="place-order-margin">
          <span>Margin Required</span>
          <span>—</span>
        </div>
        <div className="place-order-margin">
          <span>Est. Liquidation Price</span>
          <span>—</span>
        </div>
        {error && <div className="form-error">{error}</div>}
        <button
          type="submit"
          disabled={loading}
          className={`submit-btn ${side.toLowerCase()}`}
        >
          {loading ? 'Placing…' : side === 'Buy' ? 'Buy / Long' : 'Sell / Short'}
        </button>
        <div className="place-order-checkboxes">
          <label className="checkbox-label">
            <input type="checkbox" checked={postOnly} onChange={(e) => setPostOnly(e.target.checked)} />
            Post Only
          </label>
          <label className="checkbox-label">
            <input type="checkbox" checked={ioc} onChange={(e) => setIoc(e.target.checked)} />
            IOC
          </label>
        </div>
        <label className="user-id-label">
          User ID (dev)
          <input
            type="number"
            min={1}
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </label>
      </form>
    </div>
  );
}
