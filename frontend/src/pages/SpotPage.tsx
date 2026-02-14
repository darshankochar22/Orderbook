import { Link } from 'react-router-dom';
import { TokenLogo } from '../components/TokenLogo';
import { MOCK_TABLE_MARKETS } from '../mockData';
import './GenericPage.css';

export function SpotPage() {
  return (
    <div className="generic-page">
      <h1>Spot</h1>
      <p className="page-desc">Spot markets – buy and sell assets.</p>
      <div className="page-card">
        <div className="page-table-wrap">
          <table className="page-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>24h Change</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TABLE_MARKETS.filter((m) => m.id !== 'Market').map((m) => (
                <tr key={m.id}>
                  <td>
                    <Link to={`/trade/${m.id}`} className="page-link">
                      <TokenLogo symbol={m.symbol} size={24} />
                      {m.name}
                    </Link>
                  </td>
                  <td>${m.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className={m.change24h >= 0 ? 'positive' : 'negative'}>
                    {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
