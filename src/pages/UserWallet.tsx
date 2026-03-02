
import React from 'react';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { UserProfile } from '@/components/UserProfile';
import WalletConnectPrompt from '@/components/wallet/WalletConnectPrompt';
import AssetsList from '@/components/wallet/AssetsList';
import TransactionsList from '@/components/wallet/TransactionsList';
import WalletActions from '@/components/wallet/WalletActions';

const UserWallet = () => {
  const { isConnected } = useThirdweb();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Your Wallet</h1>
        
        {!isConnected ? (
          <WalletConnectPrompt />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1">
              <UserProfile />
            </div>
            
            <div className="lg:col-span-2 space-y-6">
              <AssetsList />
              <TransactionsList />
              <WalletActions />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserWallet;
