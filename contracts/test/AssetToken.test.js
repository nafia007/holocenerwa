
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AssetToken", function () {
  let AssetToken, assetToken, owner, investor1, investor2;
  let assetDetails, fundingTarget, fundingDuration, minInvestment;

  beforeEach(async function () {
    [owner, investor1, investor2] = await ethers.getSigners();

    AssetToken = await ethers.getContractFactory("AssetToken");
    
    assetDetails = {
      assetType: "Real Estate",
      description: "Test property",
      location: "Test City",
      totalValue: ethers.parseEther("1000"),
      expectedROI: 1200, // 12%
      riskLevel: "Medium",
      isActive: true
    };

    fundingTarget = ethers.parseEther("100");
    fundingDuration = 30 * 24 * 60 * 60; // 30 days
    minInvestment = ethers.parseEther("1");

    assetToken = await AssetToken.deploy(
      "Test Asset Token",
      "TAT",
      assetDetails,
      minInvestment,
      fundingDuration,
      fundingTarget
    );
    await assetToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await assetToken.owner()).to.equal(owner.address);
    });

    it("Should set the correct asset details", async function () {
      const details = await assetToken.assetDetails();
      expect(details.assetType).to.equal(assetDetails.assetType);
      expect(details.description).to.equal(assetDetails.description);
      expect(details.isActive).to.equal(assetDetails.isActive);
    });

    it("Should mint initial supply to contract", async function () {
      const maxSupply = await assetToken.MAX_SUPPLY();
      const contractAddress = await assetToken.getAddress();
      expect(await assetToken.balanceOf(contractAddress)).to.equal(maxSupply);
    });
  });

  describe("Investment", function () {
    it("Should allow valid investments", async function () {
      const investmentAmount = ethers.parseEther("10");
      
      await expect(
        assetToken.connect(investor1).invest({ value: investmentAmount })
      ).to.emit(assetToken, "InvestmentMade");

      // Account for 10% minting fee (1000 basis points)
      const mintingFee = (investmentAmount * BigInt(1000)) / BigInt(10000); // 10% fee
      const investmentAfterFee = investmentAmount - mintingFee;
      
      expect(await assetToken.investorBalances(investor1.address)).to.equal(investmentAfterFee);
      expect(await assetToken.totalRaised()).to.equal(investmentAfterFee);
    });

    it("Should reject investments below minimum", async function () {
      const belowMinimum = ethers.parseEther("0.5");
      
      await expect(
        assetToken.connect(investor1).invest({ value: belowMinimum })
      ).to.be.revertedWith("Investment below minimum");
    });

    it("Should reject investments after funding deadline", async function () {
      // Fast forward time beyond funding deadline
      await ethers.provider.send("evm_increaseTime", [fundingDuration + 1]);
      await ethers.provider.send("evm_mine");

      const investmentAmount = ethers.parseEther("10");
      
      await expect(
        assetToken.connect(investor1).invest({ value: investmentAmount })
      ).to.be.revertedWith("Funding period has ended");
    });
  });

  describe("Dividend Distribution", function () {
    beforeEach(async function () {
      // Make some investments first
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("50") });
      await assetToken.connect(investor2).invest({ value: ethers.parseEther("30") });
    });

    it("Should distribute dividends proportionally", async function () {
      const dividendAmount = ethers.parseEther("10");
      
      await expect(
        assetToken.connect(owner).distributeDividends({ value: dividendAmount })
      ).to.emit(assetToken, "DividendDistributed");
    });

    it("Should only allow owner to distribute dividends", async function () {
      await expect(
        assetToken.connect(investor1).distributeDividends({ value: ethers.parseEther("1") })
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("Fund Withdrawal", function () {
    it("Should allow owner to withdraw after funding deadline", async function () {
      // Make some investments
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("50") });
      
      // Fast forward time beyond funding deadline
      await ethers.provider.send("evm_increaseTime", [fundingDuration + 1]);
      await ethers.provider.send("evm_mine");

      await expect(assetToken.connect(owner).withdrawFunds()).to.not.be.reverted;
    });

    it("Should not allow withdrawal during active funding", async function () {
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("50") });
      
      await expect(
        assetToken.connect(owner).withdrawFunds()
      ).to.be.revertedWith("Funding still active");
    });
  });

  describe("Funding Progress", function () {
    it("Should calculate funding progress correctly", async function () {
      // To get exactly 50% progress, we need to account for the 10% fee
      // Let x be the amount sent, then 0.9x = 50% of 100 ETH = 50 ETH
      // x = 50 / 0.9 ≈ 55.555... ETH
      const investmentAmount = ethers.parseEther("55.555555555555555556"); 
      await assetToken.connect(investor1).invest({ value: investmentAmount });
      
      // Should be approximately 50%
      expect(await assetToken.getFundingProgress()).to.be.closeTo(50, 1);
    });
  });
});
