
import React from 'react';
import { Button } from '@/components/ui/button';
import { Coins, RefreshCw, AlertCircle } from 'lucide-react';
import { useTokenBalances } from '@/hooks/useTokenBalances';
import { Alert, AlertDescription } from '@/components/ui/alert';
import TokenAssetItem from './TokenAssetItem';

const AssetsList = () => {
  const { tokens, isLoading, error, refetch } = useTokenBalances();

  if (error) {
    return (
      <div className="bg-gray-800/30 rounded-lg border border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Coins className="text-blue-500" /> Your Assets
        </h2>
        
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load token balances: {error}
          </AlertDescription>
        </Alert>
        
        <Button 
          onClick={refetch} 
          variant="outline" 
          className="border-gray-700 text-blue-400 hover:bg-gray-800"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/30 rounded-lg border border-gray-700 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Coins className="text-blue-500" /> Your Assets
        </h2>
        <Button
          onClick={refetch}
          variant="ghost"
          size="sm"
          disabled={isLoading}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </div>
      
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                <div>
                  <div className="h-4 bg-gray-700 rounded w-24 mb-2"></div>
                  <div className="h-3 bg-gray-700 rounded w-16"></div>
                </div>
              </div>
              <div className="text-right">
                <div className="h-4 bg-gray-700 rounded w-20 mb-2"></div>
                <div className="h-3 bg-gray-700 rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>
      ) : tokens.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <Coins className="h-12 w-12 mx-auto mb-4 text-gray-600" />
          <p>No tokens found in your wallet</p>
          <p className="text-sm mt-2">
            Connect a wallet with token balances to see your assets
          </p>
        </div>
      ) : (
        <div className="space-y-4 divide-y divide-gray-700">
          {tokens.map((token) => (
            <TokenAssetItem 
              key={token.address}
              token={token}
            />
          ))}
        </div>
      )}
      
      {tokens.length > 0 && (
        <div className="mt-6 flex justify-between items-center pt-4 border-t border-gray-700">
          <div className="text-sm text-gray-400">
            Total Portfolio Value: ${tokens.reduce((sum, token) => sum + (token.value || 0), 0).toFixed(2)}
          </div>
          <Button variant="outline" className="border-gray-700 text-blue-400 hover:bg-gray-800">
            View Transaction History
          </Button>
        </div>
      )}
    </div>
  );
};

export default AssetsList;
