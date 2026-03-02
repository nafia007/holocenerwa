import { useState } from 'react';
import { useActiveAccount } from "thirdweb/react";
import { getContract, prepareContractCall, readContract, sendTransaction } from "thirdweb";
import { client, defaultChain } from "@/config/thirdwebClient";
import { CONTRACT_CONFIG } from "@/config/contractConfig";
import { toast } from "@/hooks/use-toast";
import { useErrorHandler } from "@/hooks/useErrorHandler";

export interface TokenizationRequestData {
  name: string;
  symbol: string;
  assetType: string;
  description: string;
  location: string;
  totalValue: bigint;
  expectedROI: bigint;
  riskLevel: string;
  minInvestment: bigint;
  fundingDuration: bigint;
  fundingTarget: bigint;
}

export interface TokenizationRequest {
  requester: string;
  name: string;
  symbol: string;
  assetDetails: {
    assetType: string;
    description: string;
    location: string;
    totalValue: bigint;
    expectedROI: bigint;
    riskLevel: string;
    isActive: boolean;
  };
  minInvestment: bigint;
  fundingDuration: bigint;
  fundingTarget: bigint;
  approved: boolean;
  deployed: boolean;
  tokenAddress: string;
  requestedAt: bigint;
}

export function useAssetFactory() {
  const account = useActiveAccount();
  const { handleError } = useErrorHandler();
  const [isLoading, setIsLoading] = useState(false);

  const getFactoryContract = () => {
    if (!CONTRACT_CONFIG.ASSET_FACTORY) {
      throw new Error("Asset Factory contract address not configured");
    }
    return getContract({
      client,
      chain: defaultChain,
      address: CONTRACT_CONFIG.ASSET_FACTORY,
    });
  };

  // Request tokenization
  const requestTokenization = async (data: TokenizationRequestData) => {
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
      const contract = getFactoryContract();
      const tokenizationFee = await readContract({
        contract,
        method: "function tokenizationFee() view returns (uint256)",
        params: [],
      });

      const transaction = prepareContractCall({
        contract,
        method: "function requestTokenization(string name, string symbol, string assetType, string description, string location, uint256 totalValue, uint256 expectedROI, string riskLevel, uint256 minInvestment, uint256 fundingDuration, uint256 fundingTarget) payable",
        params: [
          data.name,
          data.symbol,
          data.assetType,
          data.description,
          data.location,
          data.totalValue,
          data.expectedROI,
          data.riskLevel,
          data.minInvestment,
          data.fundingDuration,
          data.fundingTarget,
        ],
        value: tokenizationFee,
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Request Submitted",
        description: "Your tokenization request has been submitted successfully",
      });

      return result;
    } catch (error) {
      handleError(error, {
        title: "Request Failed",
        description: "Failed to submit tokenization request",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Get tokenization request
  const getTokenizationRequest = async (requestId: number): Promise<TokenizationRequest | null> => {
    try {
      const contract = getFactoryContract();
      // @ts-expect-error - Dynamic contract call
      const request: unknown[] = await readContract({
        contract,
        method: "function tokenizationRequests(uint256) view returns (address, string, string, tuple(string, string, string, uint256, uint256, string, bool), uint256, uint256, uint256, bool, bool, address, uint256)",
        params: [BigInt(requestId)],
      });

      if (!request || request[0] === '0x0000000000000000000000000000000000000000') {
        return null;
      }

      const assetDetailsTuple = request[3] as [string, string, string, bigint, bigint, string, boolean];

      return {
        requester: request[0] as string,
        name: request[1] as string,
        symbol: request[2] as string,
        assetDetails: {
          assetType: assetDetailsTuple[0],
          description: assetDetailsTuple[1],
          location: assetDetailsTuple[2],
          totalValue: assetDetailsTuple[3],
          expectedROI: assetDetailsTuple[4],
          riskLevel: assetDetailsTuple[5],
          isActive: assetDetailsTuple[6],
        },
        minInvestment: request[4] as bigint,
        fundingDuration: request[5] as bigint,
        fundingTarget: request[6] as bigint,
        approved: request[7] as boolean,
        deployed: request[8] as boolean,
        tokenAddress: request[9] as string,
        requestedAt: request[10] as bigint,
      };
    } catch (error) {
      handleError(error, { showToast: false });
      return null;
    }
  };

  // Get user requests
  const getUserRequests = async (userAddress: string): Promise<number[]> => {
    try {
      const contract = getFactoryContract();
      
      // Get the next request ID to know how many to check
      const nextId = await readContract({
        contract,
        method: "function nextRequestId() view returns (uint256)",
        params: [],
      });

      const requests: number[] = [];
      
      // Check each user request index
      for (let i = 0; i < Math.min(Number(nextId), 100); i++) {
        try {
          const request = await getTokenizationRequest(i);
          if (request && request.requester.toLowerCase() === userAddress.toLowerCase()) {
            requests.push(i);
          }
        } catch {
          // Skip invalid requests
          continue;
        }
      }

      return requests;
    } catch (error) {
      handleError(error, { showToast: false });
      return [];
    }
  };

  // Approve request (admin only)
  const approveRequest = async (requestId: number) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getFactoryContract();
      const transaction = prepareContractCall({
        contract,
        method: "function approveRequest(uint256 requestId)",
        params: [BigInt(requestId)],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Request Approved",
        description: `Request #${requestId} has been approved`,
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Approval Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Deploy token (admin only)
  const deployToken = async (requestId: number) => {
    if (!account) throw new Error("Wallet not connected");

    setIsLoading(true);
    try {
      const contract = getFactoryContract();
      const transaction = prepareContractCall({
        contract,
        method: "function deployToken(uint256 requestId) returns (address)",
        params: [BigInt(requestId)],
      });

      const result = await sendTransaction({ transaction, account });

      toast({
        title: "Token Deployed",
        description: `Token for request #${requestId} has been deployed`,
      });

      return result;
    } catch (error) {
      handleError(error, { title: "Deployment Failed" });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    requestTokenization,
    getTokenizationRequest,
    getUserRequests,
    approveRequest,
    deployToken,
    isLoading,
  };
}
