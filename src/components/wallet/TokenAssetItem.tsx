
import React from 'react';
import { Coins, TrendingUp, TrendingDown } from 'lucide-react';

interface TokenBalance {
  address: string;
  name: string;
  symbol: string;
  balance: string;
  decimals: number;
  price?: number;
  value?: number;
  change24h?: number;
}

interface TokenAssetItemProps {
  token: TokenBalance;
}

const TokenAssetItem = ({ token }: TokenAssetItemProps) => {
  const getTokenIcon = (symbol: string) => {
    // For now, use a generic coin icon. In a real app, you'd use actual token logos
    return <Coins className="h-5 w-5 text-blue-400" />;
  };

  const formatPrice = (price?: number) => {
    if (!price) return 'N/A';
    if (price < 0.01) return `$${price.toFixed(6)}`;
    return `$${price.toFixed(2)}`;
  };

  const formatValue = (value?: number) => {
    if (!value) return 'N/A';
    return `$${value.toFixed(2)}`;
  };

  const formatChange = (change?: number) => {
    if (change === undefined) return null;
    const isPositive = change >= 0;
    return (
      <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        {isPositive ? '+' : ''}{change.toFixed(2)}%
      </div>
    );
  };

  return (
    <div className="py-4 first:pt-0 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center">
          {getTokenIcon(token.symbol)}
        </div>
        <div>
          <h4 className="font-medium text-white">
            {token.name} ({token.symbol})
          </h4>
          <p className="text-sm text-gray-400">
            Balance: {token.balance} {token.symbol}
          </p>
          {token.price && (
            <p className="text-xs text-gray-500">
              Price: {formatPrice(token.price)}
            </p>
          )}
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-white">
          {formatValue(token.value)}
        </p>
        {formatChange(token.change24h)}
      </div>
    </div>
  );
};

export default TokenAssetItem;
