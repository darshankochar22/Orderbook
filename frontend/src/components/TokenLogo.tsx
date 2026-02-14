import { getMarketLogo } from '../mockData';

interface TokenLogoProps {
  symbol: string;
  size?: number;
  className?: string;
}

export function TokenLogo({ symbol, size = 24, className = '' }: TokenLogoProps) {
  const src = getMarketLogo(symbol);

  return (
    <span
      className={`token-logo ${className}`}
      style={{ width: size, height: size, minWidth: size, minHeight: size }}
    >
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          const fallback = e.currentTarget.nextElementSibling;
          if (fallback) (fallback as HTMLElement).style.display = 'flex';
        }}
      />
      <span className="token-logo-fallback" style={{ fontSize: size * 0.5 }}>
        {symbol.slice(0, 1)}
      </span>
    </span>
  );
}
