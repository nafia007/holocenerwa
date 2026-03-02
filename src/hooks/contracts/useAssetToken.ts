import { useState } from 'react';
import { useActiveAccount } from "thirdweb/react";
import { getContract, prepareContractCall, readContract, sendTransaction } from "thirdweb";
import { client, defaultChain } from "@/config/thirdwebClient";
import { toast } from "@/hooks/use-toast";
import { useErrorHandler } from "@/hooks/useErrorHandler";

export interface AssetDetails {
  assetType: string;
  description: string;
  location: string;
  totalValue: bigint;
  expectedROI: bigint;
  riskLevel: string;
  isActive: boolean;
}

export interface TokenInfo {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: bigint;
  maxSupply: bigint;
  minInvestment: bigint;
  fundingDeadline: bigint;
  fundingTarget: bigint;
  totalRaised: bigint;
  mintingFeePercentage: bigint;
  feeRecipient: string;
  assetDetails: AssetDetails;
}

export function useAssetToken(tokenAddress?: string) {
  const account = useActiveAccount();
  const { handleError } = useErrorHandler();
  const [isLoading, setIsLoading] = useState(false);

  const getTokenContract = (address?: string) => {
    const contractAddress = address || tokenAddress;
    if (!contractAddress) {
      throw new Error("Token address not provided");
    }
    return getContract({
      client,
      chain: defaultChain,
      address: contractAddress,
    });
  };

  // Invest in asset
  const invest = async (investmentAmount: bigint, address?: string) => {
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
      const contract = getTokenContract(address);
      const transaction = prepareContractCall({
        contract,
        method: "function invest() payable",
        params: [],
        value: investmentAmount,
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Investment Successful",
        description: "Your investment has been processed and tokens allocated",
      });

      return result;
    } catch (error) {
      handleError(error, {
        title: "Investment Failed",
        description: "Failed to process investment",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Get token balance
  const getBalance = async (walletAddress: string, address?: string): Promise<bigint> => {
    try {
      const contract = getTokenContract(address);
      const balance = await readContract({
        contract,
        method: "function balanceOf(address) view returns (uint256)",
        params: [walletAddress as `0x${string}`],
      });

      return balance;
    } catch (error) {
      handleError(error, { showToast: false });
      return BigInt(0);
    }
  };

  // Get token info
  const getTokenInfo = async (address?: string): Promise<TokenInfo | null> => {
    try {
      const contract = getTokenContract(address);

      const [name, symbol, decimals, totalSupply, maxSupply, minInvestment, fundingDeadline, fundingTarget, totalRaised, mintingFeePercentage, feeRecipient, assetDetails] = await Promise.all([
        readContract({ contract, method: "function name() view returns (string)", params: [] }),
        readContract({ contract, method: "function symbol() view returns (string)", params: [] }),
        readContract({ contract, method: "function decimals() view returns (uint8)", params: [] }),
        readContract({ contract, method: "function totalSupply() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function MAX_SUPPLY() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function minInvestment() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function fundingDeadline() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function fundingTarget() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function totalRaised() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function mintingFeePercentage() view returns (uint256)", params: [] }),
        readContract({ contract, method: "function feeRecipient() view returns (address)", params: [] }),
        readContract({ contract, method: "function assetDetails() view returns (string assetType, string description, string location, uint256 totalValue, uint256 expectedROI, string riskLevel, bool isActive)", params: [] }),
      ]);

      return {
        name,
        symbol,
        decimals,
        totalSupply,
        maxSupply,
        minInvestment,
        fundingDeadline,
        fundingTarget,
        totalRaised,
        mintingFeePercentage,
        feeRecipient,
        assetDetails: assetDetails as unknown as AssetDetails,
      };
    } catch (error) {
      handleError(error, { showToast: false });
      return null;
    }
  };

  // Get investor balance
  const getInvestorBalance = async (investorAddress: string, address?: string): Promise<bigint> => {
    try {
      const contract = getTokenContract(address);
      const balance = await readContract({
        contract,
        method: "function investorBalances(address) view returns (uint256)",
        params: [investorAddress as `0x${string}`],
      });

      return balance;
    } catch (error) {
      handleError(error, { showToast: false });
      return BigInt(0);
    }
  };

  // Approve token spending
  const approve = async (spenderAddress: string, amount: bigint, address?: string) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getTokenContract(address);
      const transaction = prepareContractCall({
        contract,
        method: "function approve(address spender, uint256 amount) returns (bool)",
        params: [spenderAddress as `0x${string}`, amount],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Approval Successful",
        description: "Token spending has been approved",
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Approval Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Get allowance
  const getAllowance = async (ownerAddress: string, spenderAddress: string, address?: string): Promise<bigint> => {
    try {
      const contract = getTokenContract(address);
      const allowance = await readContract({
        contract,
        method: "function allowance(address owner, address spender) view returns (uint256)",
        params: [ownerAddress as `0x${string}`, spenderAddress as `0x${string}`],
      });

      return allowance;
    } catch (error) {
      handleError(error, { showToast: false });
      return BigInt(0);
    }
  };

  // Activate asset (owner only)
  const activateAsset = async (address?: string) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getTokenContract(address);
      const transaction = prepareContractCall({
        contract,
        method: "function activateAsset()",
        params: [],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Asset Activated",
        description: "The asset is now active and ready for investments",
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Activation Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    invest,
    getBalance,
    getTokenInfo,
    getInvestorBalance,
    approve,
    getAllowance,
    activateAsset,
    isLoading,
  };
}
