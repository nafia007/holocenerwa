import { useState } from "react";
import { createWallet, injectedProvider, smartWallet } from "thirdweb/wallets";
import { client, defaultChain } from "@/config/thirdwebClient";
import { ACCOUNT_FACTORY_ADDRESS } from "@/config/walletConfig";
import { toast } from "@/hooks/use-toast";
import type { Account } from "thirdweb/wallets";
import type { WalletType } from "@/types/thirdweb";

export function useWalletConnection() {
  const [account, setAccount] = useState<Account | undefined>();
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async (walletType: WalletType) => {
    try {
      setIsConnecting(true);
      
      let wallet;
      let connectedAccount: Account;

      switch (walletType) {
        case "metamask": {
          // Check if MetaMask is installed
          const metamaskProvider = injectedProvider("io.metamask");
          if (!metamaskProvider) {
            throw new Error("MetaMask not installed");
          }
          
          wallet = createWallet("io.metamask");
          connectedAccount = await wallet.connect({ client, chain: defaultChain });
          break;
        }
        
        case "coinbaseWallet": {
          wallet = createWallet("com.coinbase.wallet");
          connectedAccount = await wallet.connect({ client, chain: defaultChain });
          break;
        }
        
        case "walletConnect": {
          wallet = createWallet("walletConnect");
          connectedAccount = await wallet.connect({ client, chain: defaultChain });
          break;
        }
        
        case "smartWallet": {
          // Smart wallet requires a personal wallet first
          const metamaskProvider = injectedProvider("io.metamask");
          if (!metamaskProvider) {
            throw new Error("MetaMask is required for Smart Wallet functionality");
          }
          
          const personalWallet = createWallet("io.metamask");
          const personalAccount = await personalWallet.connect({ 
            client, 
            chain: defaultChain 
          });
          
          // Create smart wallet with factory address and gasless transactions
          wallet = smartWallet({
            chain: defaultChain,
            factoryAddress: ACCOUNT_FACTORY_ADDRESS,
            gasless: true,
          });
          
          connectedAccount = await wallet.connect({
            client,
            personalAccount,
          });
          break;
        }
        
        default:
          throw new Error("Unsupported wallet type");
      }

      setAccount(connectedAccount);
      
      toast({
        title: "Wallet Connected",
        description: "You've successfully connected your wallet.",
      });
      
      return connectedAccount;
    } catch (error: unknown) {
      console.error("Error connecting wallet:", error);
      
      let errorMessage = error instanceof Error ? error.message : "Failed to connect wallet";
      
      if (errorMessage.includes("MetaMask")) {
        errorMessage = "MetaMask is required. Please install MetaMask first.";
      } else if (errorMessage.includes("user rejected")) {
        errorMessage = "Connection rejected. Please approve the connection in your wallet.";
      }
      
      toast({
        title: "Connection Failed",
        description: errorMessage,
        variant: "destructive",
      });
      
      throw error;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = async () => {
    try {
      setAccount(undefined);
      
      toast({
        title: "Wallet Disconnected",
        description: "Your wallet has been disconnected.",
      });
    } catch (error) {
      console.error("Error disconnecting wallet:", error);
    }
  };

  return {
    account,
    isConnecting,
    connectWallet,
    disconnectWallet,
  };
}
