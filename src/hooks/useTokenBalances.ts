
import { useState, useEffect } from 'react';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { ethers } from 'ethers';

interface TokenBalance {
  address: string;
  name: string;
  symbol: string;
  balance: string;
  decimals: number;
  price?: number;
  value?: number;
  change24h?: number;
}

// Common ERC-20 tokens on Polygon
const COMMON_TOKENS = [
  {
    address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
  },
  {
    address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
  },
  {
    address: '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270',
    symbol: 'WMATIC',
    name: 'Wrapped Matic',
    decimals: 18,
  },
  {
    address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    decimals: 18,
  },
];

const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
];

export function useTokenBalances() {
  const { address, isConnected } = useThirdweb();
  const [tokens, setTokens] = useState<TokenBalance[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTokenPrices = async (symbols: string[]) => {
    try {
      const symbolsQuery = symbols.join(',');
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${symbolsQuery}&vs_currencies=usd&include_24hr_change=true`
      );
      
      if (!response.ok) {
        console.warn('Failed to fetch token prices from CoinGecko');
        return {};
      }
      
      return await response.json();
    } catch (error) {
      console.warn('Error fetching token prices:', error);
      return {};
    }
  };

  const fetchTokenBalances = async () => {
    if (!address || !isConnected) return;

    setIsLoading(true);
    setError(null);

    try {
      // Use Polygon RPC endpoint
      const provider = new ethers.providers.JsonRpcProvider('https://polygon-rpc.com/');
      const tokenBalances: TokenBalance[] = [];

      // Fetch native MATIC balance
      const maticBalance = await provider.getBalance(address);
      const maticFormatted = ethers.utils.formatEther(maticBalance);
      
      if (parseFloat(maticFormatted) > 0.001) {
        tokenBalances.push({
          address: 'native',
          name: 'Polygon',
          symbol: 'MATIC',
          balance: parseFloat(maticFormatted).toFixed(4),
          decimals: 18,
        });
      }

      // Fetch ERC-20 token balances
      for (const token of COMMON_TOKENS) {
        try {
          const contract = new ethers.Contract(token.address, ERC20_ABI, provider);
          const balance = await contract.balanceOf(address);
          const balanceFormatted = ethers.utils.formatUnits(balance, token.decimals);
          
          if (parseFloat(balanceFormatted) > 0.001) {
            tokenBalances.push({
              address: token.address,
              name: token.name,
              symbol: token.symbol,
              balance: parseFloat(balanceFormatted).toFixed(4),
              decimals: token.decimals,
            });
          }
        } catch (tokenError) {
          console.warn(`Failed to fetch balance for ${token.symbol}:`, tokenError);
        }
      }

      // Fetch prices for tokens we found
      const symbolMap: { [key: string]: string } = {
        'MATIC': 'matic-network',
        'USDC': 'usd-coin',
        'USDT': 'tether',
        'WMATIC': 'matic-network',
        'DAI': 'dai',
      };

      const priceSymbols = tokenBalances.map(token => symbolMap[token.symbol]).filter(Boolean);
      const prices = await fetchTokenPrices(priceSymbols);

      // Add price and value information
      const tokensWithPrices = tokenBalances.map(token => {
        const priceId = symbolMap[token.symbol];
        const priceData = prices[priceId];
        
        if (priceData) {
          const price = priceData.usd;
          const value = parseFloat(token.balance) * price;
          const change24h = priceData.usd_24h_change;
          
          return {
            ...token,
            price,
            value,
            change24h,
          };
        }
        
        return token;
      });

      setTokens(tokensWithPrices);
    } catch (err: unknown) {
      console.error('Error fetching token balances:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch token balances');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (address && isConnected) {
      fetchTokenBalances();
    } else {
      setTokens([]);
    }
  }, [address, isConnected]);

  return {
    tokens,
    isLoading,
    error,
    refetch: fetchTokenBalances,
  };
}
