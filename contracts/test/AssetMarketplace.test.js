
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AssetMarketplace", function () {
  let AssetMarketplace, marketplace, AssetToken, assetToken;
  let owner, seller, buyer, feeRecipient, investor1;

  beforeEach(async function () {
    [owner, seller, buyer, feeRecipient, investor1] = await ethers.getSigners();

    // Deploy marketplace
    AssetMarketplace = await ethers.getContractFactory("AssetMarketplace");
    marketplace = await AssetMarketplace.deploy(feeRecipient.address);
    await marketplace.waitForDeployment();

    // Deploy asset token
    AssetToken = await ethers.getContractFactory("AssetToken");
    const assetDetails = {
      assetType: "Real Estate",
      description: "Test property",
      location: "Test City",
      totalValue: ethers.parseEther("1000"),
      expectedROI: 1200,
      riskLevel: "Medium",
      isActive: true
    };

    assetToken = await AssetToken.deploy(
      "Test Asset Token",
      "TAT",
      assetDetails,
      ethers.parseEther("1"),
      30 * 24 * 60 * 60,
      ethers.parseEther("100")
    );
    await assetToken.waitForDeployment();

    // Approve asset in marketplace
    await marketplace.approveAsset(
      await assetToken.getAddress(),
      "Test Asset Token",
      "TAT",
      "Real Estate"
    );
  });

  describe("Asset Approval", function () {
    it("Should approve assets correctly", async function () {
      const assetInfo = await marketplace.approvedAssets(await assetToken.getAddress());
      expect(assetInfo.isApproved).to.be.true;
      expect(assetInfo.name).to.equal("Test Asset Token");
      expect(assetInfo.assetType).to.equal("Real Estate");
    });

    it("Should only allow owner to approve assets", async function () {
      const AssetToken2 = await ethers.getContractFactory("AssetToken");
      const assetToken2 = await AssetToken2.deploy(
        "Test Asset Token 2",
        "TAT2",
        {
          assetType: "Art",
          description: "Test art",
          location: "Gallery",
          totalValue: ethers.parseEther("500"),
          expectedROI: 1500,
          riskLevel: "High",
          isActive: true
        },
        ethers.parseEther("1"),
        30 * 24 * 60 * 60,
        ethers.parseEther("50")
      );
      await assetToken2.waitForDeployment();

      await expect(
        marketplace.connect(seller).approveAsset(
          await assetToken2.getAddress(),
          "Test Asset Token 2",
          "TAT2",
          "Art"
        )
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("Listing Creation", function () {
    beforeEach(async function () {
      // First, let's have investor1 invest to get some tokens
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("10") });
      // Transfer some tokens to seller
      await assetToken.connect(investor1).transfer(seller.address, 5); // 5 tokens
      
      // Approve marketplace to spend seller's tokens
      await assetToken.connect(seller).approve(
        await marketplace.getAddress(),
        100
      );
    });

    it("Should create listings correctly", async function () {
      const amount = 5; // 5 tokens
      const pricePerToken = ethers.parseEther("1");

      await expect(
        marketplace.connect(seller).createListing(
          await assetToken.getAddress(),
          amount,
          pricePerToken
        )
      ).to.emit(marketplace, "AssetListed");

      const listing = await marketplace.listings(1);
      expect(listing.seller).to.equal(seller.address);
      expect(listing.amount).to.equal(amount);
      expect(listing.pricePerToken).to.equal(pricePerToken);
      expect(listing.isActive).to.be.true;
    });

    it("Should require approved assets", async function () {
      const AssetToken2 = await ethers.getContractFactory("AssetToken");
      const unapprovedToken = await AssetToken2.deploy(
        "Unapproved Token",
        "UAT",
        {
          assetType: "Art",
          description: "Test art",
          location: "Gallery",
          totalValue: ethers.parseEther("500"),
          expectedROI: 1500,
          riskLevel: "High",
          isActive: true
        },
        ethers.parseEther("1"),
        30 * 24 * 60 * 60,
        ethers.parseEther("50")
      );
      await unapprovedToken.waitForDeployment();

      // Have investor1 invest in unapprovedToken
      await unapprovedToken.connect(investor1).invest({ value: ethers.parseEther("10") });
      // Transfer tokens to seller
      await unapprovedToken.connect(investor1).transfer(seller.address, ethers.parseEther("5"));
      // Approve marketplace
      await unapprovedToken.connect(seller).approve(
        await marketplace.getAddress(),
        ethers.parseEther("100")
      );

      await expect(
        marketplace.connect(seller).createListing(
          await unapprovedToken.getAddress(),
          ethers.parseEther("5"),
          ethers.parseEther("1")
        )
      ).to.be.revertedWith("Asset not approved");
    });
  });

  describe("Asset Purchase", function () {
    beforeEach(async function () {
      // First, let's have investor1 invest to get some tokens
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("10") });
      // Transfer some tokens to seller
      await assetToken.connect(investor1).transfer(seller.address, 5); // 5 tokens
      
      // Approve marketplace to spend seller's tokens
      await assetToken.connect(seller).approve(
        await marketplace.getAddress(),
        100
      );

      // Create a listing
      await marketplace.connect(seller).createListing(
        await assetToken.getAddress(),
        5,
        ethers.parseEther("1")
      );
    });

    it("Should allow valid purchases", async function () {
      const purchaseAmount = 5; // 5 tokens
      const totalPrice = ethers.parseEther("5"); // 5 tokens * 1 ETH per token

      await expect(
        marketplace.connect(buyer).buyAsset(1, purchaseAmount, {
          value: totalPrice
        })
      ).to.emit(marketplace, "AssetSold");

      // Check buyer received tokens
      expect(await assetToken.balanceOf(buyer.address)).to.equal(purchaseAmount);
    });

    it("Should calculate and transfer marketplace fee", async function () {
      const purchaseAmount = 5; // 5 tokens
      const totalPrice = ethers.parseEther("5");
      
      const initialFeeRecipientBalance = await ethers.provider.getBalance(feeRecipient.address);
      
      await marketplace.connect(buyer).buyAsset(1, purchaseAmount, {
        value: totalPrice
      });

      const finalFeeRecipientBalance = await ethers.provider.getBalance(feeRecipient.address);
      const expectedFee = (totalPrice * BigInt(250)) / BigInt(10000); // 2.5% fee
      
      expect(finalFeeRecipientBalance - initialFeeRecipientBalance).to.equal(expectedFee);
    });

    it("Should not allow purchase of own listing", async function () {
      await expect(
        marketplace.connect(seller).buyAsset(1, 5, {
          value: ethers.parseEther("5")
        })
      ).to.be.revertedWith("Cannot buy own listing");
    });
  });

  describe("Listing Management", function () {
    beforeEach(async function () {
      // First, let's have investor1 invest to get some tokens
      await assetToken.connect(investor1).invest({ value: ethers.parseEther("10") });
      // Transfer some tokens to seller
      await assetToken.connect(investor1).transfer(seller.address, 5); // 5 tokens
      
      // Approve marketplace to spend seller's tokens
      await assetToken.connect(seller).approve(
        await marketplace.getAddress(),
        100
      );

      await marketplace.connect(seller).createListing(
        await assetToken.getAddress(),
        5,
        ethers.parseEther("1")
      );
    });

    it("Should allow listing cancellation", async function () {
      await expect(
        marketplace.connect(seller).cancelListing(1)
      ).to.emit(marketplace, "ListingCancelled");

      const listing = await marketplace.listings(1);
      expect(listing.isActive).to.be.false;
    });

    it("Should allow price updates", async function () {
      const newPrice = ethers.parseEther("2");
      
      await marketplace.connect(seller).updateListingPrice(1, newPrice);
      
      const listing = await marketplace.listings(1);
      expect(listing.pricePerToken).to.equal(newPrice);
    });

    it("Should only allow listing owner to cancel", async function () {
      await expect(
        marketplace.connect(buyer).cancelListing(1)
      ).to.be.revertedWith("Not listing owner");
    });
  });
});
