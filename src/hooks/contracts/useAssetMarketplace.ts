import { useState } from 'react';
import { useActiveAccount } from "thirdweb/react";
import { getContract, prepareContractCall, readContract, sendTransaction } from "thirdweb";
import { client, defaultChain } from "@/config/thirdwebClient";
import { CONTRACT_CONFIG } from "@/config/contractConfig";
import { toast } from "@/hooks/use-toast";
import { useErrorHandler } from "@/hooks/useErrorHandler";

export interface Listing {
  seller: string;
  tokenContract: string;
  amount: bigint;
  pricePerToken: bigint;
  isActive: boolean;
  listedAt: bigint;
}

export interface ApprovedAsset {
  tokenContract: string;
  name: string;
  symbol: string;
  assetType: string;
  isApproved: boolean;
  createdAt: bigint;
}

export function useAssetMarketplace() {
  const account = useActiveAccount();
  const { handleError } = useErrorHandler();
  const [isLoading, setIsLoading] = useState(false);

  const getMarketplaceContract = () => {
    if (!CONTRACT_CONFIG.ASSET_MARKETPLACE) {
      throw new Error("Asset Marketplace contract address not configured");
    }
    return getContract({
      client,
      chain: defaultChain,
      address: CONTRACT_CONFIG.ASSET_MARKETPLACE,
    });
  };

  // Create listing
  const createListing = async (tokenContract: string, amount: bigint, pricePerToken: bigint) => {
    if (!account) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to continue",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const contract = getMarketplaceContract();
      const transaction = prepareContractCall({
        contract,
        method: "function createListing(address tokenContract, uint256 amount, uint256 pricePerToken)",
        params: [tokenContract as `0x${string}`, amount, pricePerToken],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Listing Created",
        description: "Your tokens have been listed for sale",
      });

      return result;
    } catch (error) {
      handleError(error, {
        title: "Listing Failed",
        description: "Failed to create listing",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Buy tokens
  const buyTokens = async (listingId: number, amount: bigint, totalPrice: bigint) => {
    if (!account) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to continue",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const contract = getMarketplaceContract();
      const transaction = prepareContractCall({
        contract,
        method: "function buyTokens(uint256 listingId, uint256 amount) payable",
        params: [BigInt(listingId), amount],
        value: totalPrice,
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Purchase Successful",
        description: "Tokens have been transferred to your wallet",
      });

      return result;
    } catch (error) {
      handleError(error, {
        title: "Purchase Failed",
        description: "Failed to buy tokens",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel listing
  const cancelListing = async (listingId: number) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getMarketplaceContract();
      const transaction = prepareContractCall({
        contract,
        method: "function cancelListing(uint256 listingId)",
        params: [BigInt(listingId)],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Listing Cancelled",
        description: "Your listing has been cancelled and tokens returned",
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Cancellation Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Get listing
  const getListing = async (listingId: number): Promise<Listing | null> => {
    try {
      const contract = getMarketplaceContract();
      const listing = await readContract({
        contract,
        method: "function listings(uint256) view returns (address seller, address tokenContract, uint256 amount, uint256 pricePerToken, bool isActive, uint256 listedAt)",
        params: [BigInt(listingId)],
      });

      return listing as unknown as Listing;
    } catch (error) {
      handleError(error, { showToast: false });
      return null;
    }
  };

  // Get approved asset
  const getApprovedAsset = async (tokenContract: string): Promise<ApprovedAsset | null> => {
    try {
      const contract = getMarketplaceContract();
      const asset = await readContract({
        contract,
        method: "function approvedAssets(address) view returns (address tokenContract, string name, string symbol, string assetType, bool isApproved, uint256 createdAt)",
        params: [tokenContract as `0x${string}`],
      });

      return asset as unknown as ApprovedAsset;
    } catch (error) {
      handleError(error, { showToast: false });
      return null;
    }
  };

  // Get all approved assets
  const getAllApprovedAssets = async (): Promise<string[]> => {
    try {
      const contract = getMarketplaceContract();
      const assets: string[] = [];
      let i = 0;
      
      while (true) {
        try {
          const asset = await readContract({
            contract,
            method: "function allAssets(uint256) view returns (address)",
            params: [BigInt(i)],
          });
          if (asset) {
            assets.push(asset);
            i++;
          } else {
            break;
          }
        } catch {
          break;
        }
      }

      return assets;
    } catch (error) {
      handleError(error, { showToast: false });
      return [];
    }
  };

  // Approve asset (admin only)
  const approveAsset = async (tokenContract: string, name: string, symbol: string, assetType: string) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getMarketplaceContract();
      const transaction = prepareContractCall({
        contract,
        method: "function approveAsset(address tokenContract, string name, string symbol, string assetType)",
        params: [tokenContract as `0x${string}`, name, symbol, assetType],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Asset Approved",
        description: `${name} (${symbol}) has been approved for trading`,
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Approval Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createListing,
    buyTokens,
    cancelListing,
    getListing,
    getApprovedAsset,
    getAllApprovedAssets,
    approveAsset,
    isLoading,
  };
}
