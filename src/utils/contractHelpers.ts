import { formatUnits, parseUnits } from "ethers/lib/utils";

/**
 * Format token amount from wei to human-readable format
 */
export function formatTokenAmount(amount: bigint, decimals: number = 18): string {
  return formatUnits(amount.toString(), decimals);
}

/**
 * Parse human-readable token amount to wei
 */
export function parseTokenAmount(amount: string, decimals: number = 18): bigint {
  return BigInt(parseUnits(amount, decimals).toString());
}

/**
 * Format ETH amount from wei to ETH
 */
export function formatEther(amount: bigint): string {
  return formatUnits(amount.toString(), 18);
}

/**
 * Parse ETH amount to wei
 */
export function parseEther(amount: string): bigint {
  return BigInt(parseUnits(amount, 18).toString());
}

/**
 * Calculate minting fee for investment
 */
export function calculateMintingFee(investmentAmount: bigint, feePercentage: bigint): bigint {
  return (investmentAmount * feePercentage) / BigInt(10000);
}

/**
 * Calculate net investment after fee
 */
export function calculateNetInvestment(investmentAmount: bigint, feePercentage: bigint): bigint {
  const fee = calculateMintingFee(investmentAmount, feePercentage);
  return investmentAmount - fee;
}

/**
 * Calculate expected tokens for investment
 */
export function calculateExpectedTokens(
  investmentAmount: bigint,
  feePercentage: bigint,
  fundingTarget: bigint,
  maxSupply: bigint
): bigint {
  const netInvestment = calculateNetInvestment(investmentAmount, feePercentage);
  return (netInvestment * maxSupply) / fundingTarget;
}

/**
 * Calculate total price for marketplace purchase
 */
export function calculateTotalPrice(amount: bigint, pricePerToken: bigint, marketplaceFee: bigint): bigint {
  const basePrice = amount * pricePerToken;
  const fee = (basePrice * marketplaceFee) / BigInt(10000);
  return basePrice + fee;
}

/**
 * Format percentage from basis points
 */
export function formatPercentage(basisPoints: bigint): string {
  return (Number(basisPoints) / 100).toFixed(2) + "%";
}

/**
 * Check if funding period is active
 */
export function isFundingActive(fundingDeadline: bigint): boolean {
  return BigInt(Math.floor(Date.now() / 1000)) <= fundingDeadline;
}

/**
 * Get remaining funding time in seconds
 */
export function getRemainingFundingTime(fundingDeadline: bigint): bigint {
  const now = BigInt(Math.floor(Date.now() / 1000));
  return fundingDeadline > now ? fundingDeadline - now : BigInt(0);
}

/**
 * Format time duration
 */
export function formatDuration(seconds: bigint): string {
  const days = Number(seconds) / (24 * 60 * 60);
  if (days >= 1) {
    return `${Math.floor(days)} days`;
  }
  const hours = Number(seconds) / (60 * 60);
  if (hours >= 1) {
    return `${Math.floor(hours)} hours`;
  }
  const minutes = Number(seconds) / 60;
  return `${Math.floor(minutes)} minutes`;
}

/**
 * Calculate funding progress percentage
 */
export function calculateFundingProgress(totalRaised: bigint, fundingTarget: bigint): number {
  if (fundingTarget === BigInt(0)) return 0;
  return (Number(totalRaised) / Number(fundingTarget)) * 100;
}

/**
 * Validate Ethereum address
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Shorten address for display
 */
export function shortenAddress(address: string): string {
  if (!isValidAddress(address)) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Convert timestamp to date
 */
export function timestampToDate(timestamp: bigint): Date {
  return new Date(Number(timestamp) * 1000);
}

/**
 * Format date for display
 */
export function formatDate(timestamp: bigint): string {
  const date = timestampToDate(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
