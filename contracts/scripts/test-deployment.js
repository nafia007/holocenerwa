const hre = require("hardhat");
const fs = require("fs");

async function main() {
  // Read deployment info
  const deploymentInfo = JSON.parse(fs.readFileSync("./deployment-info.json", "utf8"));
  
  console.log("Testing deployed contracts...");
  console.log("Network:", deploymentInfo.network);
  
  // Test AssetFactory
  console.log("\n=== Testing AssetFactory ===");
  const assetFactory = await hre.ethers.getContractAt("AssetFactory", deploymentInfo.assetFactory);
  
  // Check fee recipient
  const feeRecipient = await assetFactory.feeRecipient();
  console.log("Fee recipient:", feeRecipient);
  console.log("Expected fee recipient:", deploymentInfo.feeRecipient);
  console.log("Fee recipient matches:", feeRecipient.toLowerCase() === deploymentInfo.feeRecipient.toLowerCase());
  
  // Check tokenization fee
  const tokenizationFee = await assetFactory.tokenizationFee();
  console.log("Tokenization fee:", hre.ethers.formatEther(tokenizationFee), "ETH");
  
  // Test AssetMarketplace
  console.log("\n=== Testing AssetMarketplace ===");
  const assetMarketplace = await hre.ethers.getContractAt("AssetMarketplace", deploymentInfo.assetMarketplace);
  
  // Check fee recipient
  const marketplaceFeeRecipient = await assetMarketplace.feeRecipient();
  console.log("Marketplace fee recipient:", marketplaceFeeRecipient);
  console.log("Marketplace fee recipient matches:", marketplaceFeeRecipient.toLowerCase() === deploymentInfo.feeRecipient.toLowerCase());
  
  // Check if sample asset is approved
  const isApproved = await assetMarketplace.approvedAssets(deploymentInfo.sampleAssetToken);
  console.log("Sample asset approved:", isApproved);
  
  // Test AssetToken
  console.log("\n=== Testing AssetToken ===");
  const assetToken = await hre.ethers.getContractAt("AssetToken", deploymentInfo.sampleAssetToken);
  
  // Check token details
  const name = await assetToken.name();
  const symbol = await assetToken.symbol();
  console.log("Token name:", name);
  console.log("Token symbol:", symbol);
  
  // Check asset details
  const assetDetails = await assetToken.assetDetails();
  console.log("Asset type:", assetDetails.assetType);
  console.log("Asset description:", assetDetails.description);
  console.log("Asset location:", assetDetails.location);
  console.log("Total value:", hre.ethers.formatEther(assetDetails.totalValue), "ETH");
  console.log("Expected ROI:", assetDetails.expectedROI.toString());
  console.log("Risk level:", assetDetails.riskLevel);
  
  // Check funding parameters
  const minInvestment = await assetToken.minInvestment();
  const fundingTarget = await assetToken.fundingTarget();
  const fundingDeadline = await assetToken.fundingDeadline();
  
  console.log("Minimum investment:", hre.ethers.formatEther(minInvestment), "ETH");
  console.log("Funding target:", hre.ethers.formatEther(fundingTarget), "ETH");
  console.log("Funding deadline:", new Date(Number(fundingDeadline) * 1000).toISOString());
  
  console.log("\n=== All Tests Completed Successfully! ===");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });