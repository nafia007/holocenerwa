
import React, { useEffect, useState } from 'react';
import { Wallet, AlertCircle, ExternalLink, User } from 'lucide-react';
import { ConnectWalletButton } from '@/components/ConnectWallet';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { useAuth } from '@/context/AuthProvider';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const WalletConnectPrompt = () => {
  const { isConnecting } = useThirdweb();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState<boolean | null>(null);
  
  useEffect(() => {
    // Check if MetaMask is installed
    const checkMetaMask = () => {
      try {
        // @ts-expect-error - ethereum is injected by MetaMask
        const hasMetaMask = !!window.ethereum?.isMetaMask;
        setIsMetaMaskInstalled(hasMetaMask);
      } catch (e) {
        console.error("Error checking for MetaMask:", e);
        setIsMetaMaskInstalled(false);
      }
    };
    
    checkMetaMask();
  }, []);

  // Show authentication prompt if user is not logged in
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 bg-gray-800/30 rounded-lg border border-gray-700">
        <User className="h-16 w-16 text-blue-500 mb-4" />
        <h2 className="text-2xl font-semibold text-white mb-2">Sign In Required</h2>
        <p className="text-gray-400 text-center mb-6 max-w-md">
          Please sign in to your account to access wallet functionality and manage your tokenized assets.
        </p>
        
        <Button 
          onClick={() => navigate('/auth')} 
          className="bg-blue-600 hover:bg-blue-700"
        >
          Sign In / Sign Up
        </Button>
        
        <div className="mt-6 text-sm text-gray-400 max-w-md">
          <p className="mb-2">Why sign in?</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Securely link your wallet to your account</li>
            <li>Track your tokenized asset portfolio</li>
            <li>Access exclusive features and benefits</li>
            <li>Maintain transaction history and preferences</li>
          </ul>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-gray-800/30 rounded-lg border border-gray-700">
      <Wallet className="h-16 w-16 text-blue-500 mb-4" />
      <h2 className="text-2xl font-semibold text-white mb-2">Connect Your Wallet</h2>
      <p className="text-gray-400 text-center mb-6 max-w-md">
        Connect your wallet to access all features including smart contract wallet functionality, 
        tokenized assets, and more.
      </p>
      
      {isConnecting && (
        <Alert variant="default" className="bg-blue-900/30 border-blue-800 mb-4 max-w-md">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertTitle className="text-white">Connecting wallet</AlertTitle>
          <AlertDescription className="text-gray-300">
            Please confirm the connection in your wallet extension or app.
          </AlertDescription>
        </Alert>
      )}
      
      {isMetaMaskInstalled === false && (
        <Alert variant="destructive" className="mb-4 max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>MetaMask not detected</AlertTitle>
          <AlertDescription className="flex flex-col gap-2">
            <span>To use MetaMask, please install the browser extension first.</span>
            <Button 
              variant="outline" 
              className="mt-2" 
              onClick={() => window.open("https://metamask.io/download/", "_blank")}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Install MetaMask
            </Button>
          </AlertDescription>
        </Alert>
      )}
      
      <ConnectWalletButton />
      
      <div className="mt-6 text-sm text-gray-400 max-w-md">
        <p className="mb-2">Troubleshooting:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Make sure your wallet extension is installed (MetaMask, Coinbase Wallet, etc.)</li>
          <li>If using WalletConnect, ensure your mobile wallet app is installed and ready to scan</li>
          <li>Check that you're on a supported network (Ethereum, Polygon, Amoy)</li>
          <li>Try refreshing the page if the connection is taking too long</li>
          <li>Ensure you're using a compatible browser (Chrome, Firefox, Brave, Edge)</li>
        </ul>
      </div>
    </div>
  );
};

export default WalletConnectPrompt;
