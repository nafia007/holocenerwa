
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRightLeft } from 'lucide-react';
import TransactionItem from './TransactionItem';

const TransactionsList = () => {
  return (
    <div className="bg-gray-800/30 rounded-lg border border-gray-700 p-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <ArrowRightLeft className="text-blue-500" /> Recent Transactions
      </h2>
      
      <div className="text-center py-8 text-gray-400">
        <ArrowRightLeft className="h-12 w-12 mx-auto mb-4 text-gray-600" />
        <p>No transactions found</p>
        <p className="text-sm mt-2">
          Your transaction history will appear here after making investments
        </p>
      </div>
      
      <div className="mt-4 flex justify-end">
        <Button variant="outline" className="border-gray-700 text-blue-400 hover:bg-gray-800">
          View All Transactions
        </Button>
      </div>
    </div>
  );
};

export default TransactionsList;
