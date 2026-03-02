import React, { useState, useEffect } from 'react';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Wallet, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { injectedProvider } from "thirdweb/wallets";

export function ConnectWalletButton() {
  const { isConnected, address, disconnect, connect, isConnecting } = useThirdweb();
  const [open, setOpen] = useState(false);
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);

  // Check if MetaMask is available
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false);
  
  useEffect(() => {
    const checkMetaMask = async () => {
      try {
        const metamaskProvider = injectedProvider("io.metamask");
        setIsMetaMaskAvailable(!!metamaskProvider);
      } catch (e) {
        setIsMetaMaskAvailable(false);
      }
    };
    
    checkMetaMask();
  }, []);

  if (isConnected && address) {
    return (
      <Button 
        variant="outline" 
        className="border-border text-foreground hover:bg-secondary flex items-center"
        onClick={() => disconnect()}
      >
        <Wallet className="mr-2 h-4 w-4" />
        {address.substring(0, 6)}...{address.substring(address.length - 4)}
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button disabled={isConnecting}>
          {isConnecting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Connecting...
            </>
          ) : (
            'Connect Wallet'
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-sm bg-background text-foreground border border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Connect Wallet</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Select a wallet provider to connect to the application.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 py-4">
          <WalletOption 
            name="MetaMask" 
            description="Connect using browser extension" 
            walletType="metamask"
            onClose={() => setOpen(false)}
            connectingWallet={connectingWallet}
            setConnectingWallet={setConnectingWallet}
            isAvailable={isMetaMaskAvailable}
          />
          <WalletOption 
            name="Smart Wallet" 
            description="Connect using Thirdweb's Smart Wallet (requires MetaMask)" 
            walletType="smartWallet"
            onClose={() => setOpen(false)}
            connectingWallet={connectingWallet}
            setConnectingWallet={setConnectingWallet}
            isAvailable={isMetaMaskAvailable}
            requiresMetaMask={true}
          />
          <WalletOption 
            name="Coinbase Wallet" 
            description="Connect using Coinbase Wallet app" 
            walletType="coinbaseWallet"
            onClose={() => setOpen(false)}
            connectingWallet={connectingWallet}
            setConnectingWallet={setConnectingWallet}
            isAvailable={true}
          />
          <WalletOption 
            name="WalletConnect" 
            description="Connect using mobile wallet" 
            walletType="walletConnect"
            onClose={() => setOpen(false)}
            connectingWallet={connectingWallet}
            setConnectingWallet={setConnectingWallet}
            isAvailable={true}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function WalletOption({ 
  name, 
  description, 
  walletType,
  onClose,
  connectingWallet,
  setConnectingWallet,
  isAvailable,
  requiresMetaMask = false
}: { 
  name: string; 
  description: string; 
  walletType: string;
  onClose: () => void;
  connectingWallet: string | null;
  setConnectingWallet: (wallet: string | null) => void;
  isAvailable: boolean;
  requiresMetaMask?: boolean;
}) {
  const { connect, isConnecting } = useThirdweb();
  const isThisWalletConnecting = connectingWallet === walletType;
  const canConnect = isAvailable || (!requiresMetaMask && walletType !== "metamask");
  
  const handleConnect = async () => {
    try {
      if (requiresMetaMask && !isAvailable) {
        toast({
          title: "MetaMask Required",
          description: "Smart Wallet requires MetaMask to be installed. Please install MetaMask first.",
          variant: "destructive",
        });
        return;
      }
      
      if (!isAvailable && walletType === "metamask") {
        toast({
          title: "MetaMask Not Available",
          description: "Please install MetaMask extension and refresh the page",
          variant: "destructive",
        });
        return;
      }
      
      setConnectingWallet(walletType);
      await connect(walletType);
      onClose();
      toast({
        title: "Wallet Connected",
        description: `Your ${name} has been successfully connected.`,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : `Failed to connect ${name}. Please try again.`;
      
      // More user-friendly error messages
      let displayMessage = errorMessage;
      if (errorMessage.includes("user rejected")) {
        displayMessage = "Connection rejected. Please approve the connection in your wallet.";
      } else if (errorMessage.includes("already processing")) {
        displayMessage = "A connection is already in progress. Please check your wallet.";
      } else if (errorMessage.includes("chain") && errorMessage.includes("not supported")) {
        displayMessage = "Please switch to a supported network (Ethereum, Polygon, Amoy) in your wallet.";
      } else if (errorMessage.includes("MetaMask")) {
        displayMessage = "MetaMask is required for this wallet type. Please install MetaMask first.";
      }
      
      toast({
        title: "Connection Failed",
        description: displayMessage,
        variant: "destructive",
      });
    } finally {
      setConnectingWallet(null);
    }
  };
  
  const getButtonClass = () => {
    if (!canConnect) {
      return "flex items-center justify-between p-3 rounded-lg bg-muted opacity-70 cursor-not-allowed";
    }
    return "flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-muted transition-colors";
  };
  
  return (
    <button
      className={getButtonClass()}
      onClick={handleConnect}
      disabled={isConnecting || !canConnect}
    >
      <div className="flex flex-col items-start">
        <div className="flex items-center">
          <span className="font-semibold">{name}</span>
          {!canConnect && (
            <span className="ml-2 text-xs text-destructive font-normal">
              {requiresMetaMask ? "(Requires MetaMask)" : "(Not detected)"}
            </span>
          )}
        </div>
        <span className="text-sm text-muted-foreground">{description}</span>
      </div>
      {isThisWalletConnecting ? (
        <div className="h-5 w-5 border-2 border-t-transparent border-primary rounded-full animate-spin" />
      ) : (
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      )}
    </button>
  );
}