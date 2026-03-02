import React, { createContext, useContext, ReactNode } from 'react';
import { useWalletOperations } from "@/hooks/useWalletOperations";
import type { ThirdwebContextValue } from "@/types/thirdweb";

const ThirdwebContext = createContext<ThirdwebContextValue | undefined>(undefined);

export function useThirdweb() {
  const context = useContext(ThirdwebContext);
  if (!context) {
    throw new Error("useThirdweb must be used within a ThirdwebProvider");
  }
  return context;
}

export function ThirdwebContextProvider({ children }: { children: ReactNode }) {
  const { account, isConnecting, connectWallet, disconnectWallet, linkWalletToProfile } = useWalletOperations();
  
  const address = account?.address;
  
  const value: ThirdwebContextValue = {
    address,
    account,
    isConnecting,
    isConnected: !!address,
    connect: connectWallet,
    disconnect: disconnectWallet,
    linkWalletToProfile: () => linkWalletToProfile(address),
  };
  
  return (
    <ThirdwebContext.Provider value={value}>
      {children}
    </ThirdwebContext.Provider>
  );
}
