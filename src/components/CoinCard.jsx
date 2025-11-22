import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const CoinCard = ({ coin }) => {
  const priceChange = coin.price_change_percentage_24h;
  const isPositive = priceChange >= 0;

  return (
    <div className="card">
      <div className="coin-header">
        <img src={coin.image} alt={coin.name} className="coin-icon" />
        <div>
          <h3 className="coin-name">{coin.name}</h3>
          <span className="coin-symbol">{coin.symbol}</span>
        </div>
      </div>

      <div className="coin-price">
        ${coin.current_price.toLocaleString()}
      </div>

      <div className="coin-stats">
        <div className={`flex items-center gap-1 ${isPositive ? 'price-up' : 'price-down'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(priceChange).toFixed(2)}%</span>
        </div>
        <div>
          Volumen: ${(coin.total_volume / 1000000).toFixed(1)}M
        </div>
      </div>
    </div>
  );
};

export default CoinCard;
