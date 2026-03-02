import { Account } from "thirdweb/wallets";

export interface ThirdwebContextValue {
  address: string | undefined;
  isConnecting: boolean;
  isConnected: boolean;
  connect: (walletType: string) => Promise<void>;
  disconnect: () => Promise<void>;
  linkWalletToProfile: () => Promise<void>;
  account: Account | undefined;
}

export type WalletType = "metamask" | "coinbaseWallet" | "walletConnect" | "smartWallet";
