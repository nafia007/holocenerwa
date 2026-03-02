import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthProvider";
import { useWalletConnection } from "./useWalletConnection";
import type { WalletType } from "@/types/thirdweb";

export function useWalletOperations() {
  const { user, updateProfile } = useAuth();
  const { account, isConnecting, connectWallet: connect, disconnectWallet: disconnect } = useWalletConnection();
  
  const connectWallet = async (walletType: WalletType) => {
    // Connection is handled in useWalletConnection, errors are propagated
    await connect(walletType);
  };
  
  const disconnectWallet = async () => {
    try {
      await disconnect();
    } catch (error) {
      console.error("Error disconnecting wallet:", error);
    }
  };
  
  const linkWalletToProfile = async (address: string | undefined) => {
    if (!address) {
      toast({
        title: "No Wallet Connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Not Authenticated",
        description: "Please sign in to link your wallet",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const { error } = await updateProfile({ wallet_address: address });
      
      if (error) throw error;
      
      toast({
        title: "Wallet Linked",
        description: "Your wallet has been successfully linked to your profile.",
      });
    } catch (error: unknown) {
      console.error("Error linking wallet:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to link wallet to profile";
      toast({
        title: "Failed to Link Wallet",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  return {
    account,
    isConnecting,
    connectWallet,
    disconnectWallet,
    linkWalletToProfile,
  };
}
