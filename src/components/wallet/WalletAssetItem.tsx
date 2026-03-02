
import React from 'react';
import { Coins } from 'lucide-react';

interface WalletAssetItemProps {
  name: string;
  balance: string;
  value: string;
  change: string;
  positive: boolean;
}

const WalletAssetItem = ({ name, balance, value, change, positive }: WalletAssetItemProps) => {
  return (
    <div className="py-4 first:pt-0 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center">
          <Coins className="h-5 w-5 text-blue-400" />
        </div>
        <div>
          <h4 className="font-medium text-white">{name}</h4>
          <p className="text-sm text-gray-400">Balance: {balance}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-white">{value}</p>
        <p className={`text-sm ${positive ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </p>
      </div>
    </div>
  );
};

export default WalletAssetItem;
