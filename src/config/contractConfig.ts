// Contract addresses and configuration
export const CONTRACT_CONFIG = {
  // Fee recipient wallet address
  FEE_RECIPIENT: "0xE164828e15f29603d98A9994F559e0d41E6317eD",
  
  // Contract addresses (will be updated after deployment)
  ASSET_FACTORY: "",
  ASSET_MARKETPLACE: "",
  
  // Fee configuration
  MINTING_FEE_PERCENTAGE: 1000, // 10% in basis points
  TOKENIZATION_FEE: "0.1", // ETH
  
  // Network configuration
  EXPLORER_URLS: {
    mainnet: "https://etherscan.io",
    polygon: "https://polygonscan.com",
    amoy: "https://amoy.polygonscan.com",
    sepolia: "https://sepolia.etherscan.io"
  }
};

export function getExplorerUrl(chainId: number): string {
  switch (chainId) {
    case 1:
      return CONTRACT_CONFIG.EXPLORER_URLS.mainnet;
    case 137:
      return CONTRACT_CONFIG.EXPLORER_URLS.polygon;
    case 80002:
      return CONTRACT_CONFIG.EXPLORER_URLS.amoy;
    case 11155111:
      return CONTRACT_CONFIG.EXPLORER_URLS.sepolia;
    default:
      return CONTRACT_CONFIG.EXPLORER_URLS.amoy;
  }
}