
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  
  // Fee recipient wallet address
  const FEE_RECIPIENT = "0xE164828e15f29603d98A9994F559e0d41E6317eD";

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());
  console.log("Fee recipient:", FEE_RECIPIENT);

  // Deploy AssetFactory first
  console.log("\nDeploying AssetFactory...");
  const AssetFactory = await hre.ethers.getContractFactory("AssetFactory");
  const assetFactory = await AssetFactory.deploy(FEE_RECIPIENT); // Fee recipient
  await assetFactory.waitForDeployment();
  console.log("AssetFactory deployed to:", await assetFactory.getAddress());

  // Deploy AssetMarketplace
  console.log("\nDeploying AssetMarketplace...");
  const AssetMarketplace = await hre.ethers.getContractFactory("AssetMarketplace");
  const assetMarketplace = await AssetMarketplace.deploy(FEE_RECIPIENT); // Fee recipient
  await assetMarketplace.waitForDeployment();
  console.log("AssetMarketplace deployed to:", await assetMarketplace.getAddress());

  // Example: Deploy a sample AssetToken for testing
  console.log("\nDeploying sample AssetToken...");
  const AssetToken = await hre.ethers.getContractFactory("AssetToken");
  
  const sampleAssetDetails = {
    assetType: "Real Estate",
    description: "Prime commercial property in downtown financial district",
    location: "New York, NY",
    totalValue: hre.ethers.parseEther("1000"), // 1000 ETH worth
    expectedROI: 1200, // 12% in basis points
    riskLevel: "Low",
    isActive: true
  };

  const sampleAssetToken = await AssetToken.deploy(
    "Commercial Property Token",
    "CPT",
    sampleAssetDetails,
    hre.ethers.parseEther("0.1"), // 0.1 ETH minimum investment
    30 * 24 * 60 * 60, // 30 days funding duration
    hre.ethers.parseEther("500") // 500 ETH funding target
  );
  await sampleAssetToken.waitForDeployment();
  console.log("Sample AssetToken deployed to:", await sampleAssetToken.getAddress());

  // Approve the sample asset in the marketplace
  console.log("\nApproving sample asset in marketplace...");
  await assetMarketplace.approveAsset(
    await sampleAssetToken.getAddress(),
    "Commercial Property Token",
    "CPT",
    "Real Estate"
  );
  console.log("Sample asset approved in marketplace");

  console.log("\n=== Deployment Summary ===");
  console.log("AssetFactory:", await assetFactory.getAddress());
  console.log("AssetMarketplace:", await assetMarketplace.getAddress());
  console.log("Sample AssetToken:", await sampleAssetToken.getAddress());
  console.log("Fee Recipient:", FEE_RECIPIENT);
  console.log("Deployer:", deployer.address);
  console.log("Network:", hre.network.name);

  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    assetFactory: await assetFactory.getAddress(),
    assetMarketplace: await assetMarketplace.getAddress(),
    sampleAssetToken: await sampleAssetToken.getAddress(),
    feeRecipient: FEE_RECIPIENT,
    deployer: deployer.address,
    deployedAt: new Date().toISOString()
  };

  const fs = require("fs");
  fs.writeFileSync(
    "./deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\nDeployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
