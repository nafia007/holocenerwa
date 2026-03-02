import { createThirdwebClient, defineChain } from "thirdweb";
import { polygon, ethereum } from "thirdweb/chains";

// Thirdweb v5 client configuration
export const THIRDWEB_CLIENT_ID = "2b75cbcea26c7d0eef8f35e929b2b381";

// Alchemy API key
export const ALCHEMY_API_KEY = "di-8XLc6-4g0MgKv5C_L7";

// Alchemy RPC URLs
export const ALCHEMY_RPC_URLS = {
  ethereum: `https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
  polygon: `https://polygon-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
  sepolia: `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
  amoy: `https://polygon-amoy.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
};

export const client = createThirdwebClient({
  clientId: THIRDWEB_CLIENT_ID,
});

// Define chains with Alchemy RPC endpoints
export const ethereumWithAlchemy = defineChain({
  ...ethereum,
  rpc: ALCHEMY_RPC_URLS.ethereum,
});

export const polygonWithAlchemy = defineChain({
  ...polygon,
  rpc: ALCHEMY_RPC_URLS.polygon,
});

// Supported chains with Alchemy RPC
export const supportedChains = [ethereumWithAlchemy, polygonWithAlchemy];
export const defaultChain = polygonWithAlchemy;
