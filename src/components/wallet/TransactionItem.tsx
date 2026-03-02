
import React from 'react';

interface TransactionItemProps {
  type: string;
  asset: string;
  amount: string;
  date: string;
  status: string;
}

const TransactionItem = ({ type, asset, amount, date, status }: TransactionItemProps) => {
  return (
    <div className="py-4 first:pt-0 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2">
          <span className={`text-sm px-2 py-1 rounded ${type === 'Purchase' ? 'bg-green-900/30 text-green-400' : 'bg-blue-900/30 text-blue-400'}`}>
            {type}
          </span>
          <h4 className="font-medium text-white">{asset}</h4>
        </div>
        <p className="text-sm text-gray-400">Amount: {amount} • {date}</p>
      </div>
      <div className="text-right">
        <p className={`text-sm px-2 py-1 rounded ${status === 'Completed' ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'}`}>
          {status}
        </p>
      </div>
    </div>
  );
};

export default TransactionItem;
