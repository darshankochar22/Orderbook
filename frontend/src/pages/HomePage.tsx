import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TokenLogo } from '../components/TokenLogo';
import {
  MOCK_HERO_SLIDES,
  MOCK_NEW_MARKETS,
  MOCK_TOP_MOVERS,
  MOCK_POPULAR,
  MOCK_TABLE_MARKETS,
} from '../mockData';
import './HomePage.css';

function formatVol(n: number) {
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

type TableTab = 'spot' | 'futures' | 'lend';

export function HomePage() {
  const [tableTab, setTableTab] = useState<TableTab>('futures');
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((i) => (i + 1) % MOCK_HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const hero = MOCK_HERO_SLIDES[heroIndex];

  return (
    <main className="home-main">
        <section className="hero">
          <div className="hero-content">
            <h2 className="hero-title">{hero.title}</h2>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <button type="button" className="hero-cta">{hero.cta}</button>
          </div>
          <div className="hero-visual">
            <img src={hero.imageUrl} alt="" className="hero-image" />
          </div>
          <div className="hero-dots">
            {MOCK_HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                className={heroIndex === i ? 'active' : ''}
                onClick={() => setHeroIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="market-sections">
          <div className="market-section">
            <div className="section-header">
              <img src="https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png" alt="" className="section-image" />
              <h3 className="section-title">New</h3>
            </div>
            <span className="section-label">24h Change</span>
            <ul className="market-cards">
              {MOCK_NEW_MARKETS.map((m) => (
                <li key={m.id}>
                  <Link to={`/trade/${m.id}`} className="market-card">
                    <TokenLogo symbol={m.symbol} size={28} />
                    <span className="card-name">{m.name}</span>
                    <span className="card-price">${m.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
                    <span className={`card-change ${m.change24h >= 0 ? 'positive' : 'negative'}`}>
                      {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="market-section">
            <div className="section-header">
              <img src="https://assets.coingecko.com/coins/images/1/small/bitcoin.png" alt="" className="section-image" />
              <h3 className="section-title">Top Movers</h3>
            </div>
            <span className="section-label">24h Change</span>
            <ul className="market-cards">
              {MOCK_TOP_MOVERS.map((m) => (
                <li key={m.id}>
                  <Link to={`/trade/${m.id}`} className="market-card">
                    <TokenLogo symbol={m.symbol} size={28} />
                    <span className="card-name">{m.name}</span>
                    <span className="card-price">${m.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
                    <span className={`card-change ${m.change24h >= 0 ? 'positive' : 'negative'}`}>
                      {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="market-section">
            <div className="section-header">
              <img src="https://assets.coingecko.com/coins/images/4128/small/solana.png" alt="" className="section-image" />
              <h3 className="section-title">Popular</h3>
            </div>
            <span className="section-label">24h Change</span>
            <ul className="market-cards">
              {MOCK_POPULAR.map((m) => (
                <li key={m.id}>
                  <Link to={`/trade/${m.id}`} className="market-card">
                    <TokenLogo symbol={m.symbol} size={28} />
                    <span className="card-name">{m.name}</span>
                    <span className="card-price">${m.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
                    <span className={`card-change ${m.change24h >= 0 ? 'positive' : 'negative'}`}>
                      {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="markets-table-section">
          <div className="table-tabs">
            <button type="button" className={tableTab === 'spot' ? 'active' : ''} onClick={() => setTableTab('spot')}>Spot</button>
            <button type="button" className={tableTab === 'futures' ? 'active' : ''} onClick={() => setTableTab('futures')}>Futures</button>
            <button type="button" className={tableTab === 'lend' ? 'active' : ''} onClick={() => setTableTab('lend')}>Lend</button>
          </div>
          <div className="table-wrap">
            <table className="markets-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>24h Volume</th>
                  <th>Open Interest</th>
                  <th>24h Change</th>
                  <th>Last 7 Days</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_TABLE_MARKETS.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <Link to={`/trade/${m.id}`} className="table-market-link">
                        <TokenLogo symbol={m.symbol} size={24} />
                        {m.name}
                      </Link>
                    </td>
                    <td>${m.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</td>
                    <td>{formatVol(m.volume24h ?? 0)}</td>
                    <td>{formatVol(m.openInterest ?? 0)}</td>
                    <td>
                      <span className={m.change24h >= 0 ? 'positive' : 'negative'}>
                        {m.change24h >= 0 ? '+' : ''}{m.change24h}%
                      </span>
                    </td>
                    <td>
                      <span className={`mini-chart ${m.change24h >= 0 ? 'positive' : 'negative'}`}>▁▂▃▄▅▆▇</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    </main>
  );
}
