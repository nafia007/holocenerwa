
// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./AssetToken.sol";

contract AssetMarketplace is ReentrancyGuard, Ownable, Pausable {
    struct Listing {
        address seller;
        address tokenContract;
        uint256 amount;
        uint256 pricePerToken;
        bool isActive;
        uint256 listedAt;
    }
    
    struct AssetInfo {
        address tokenContract;
        string name;
        string symbol;
        string assetType;
        bool isApproved;
        uint256 createdAt;
    }
    
    mapping(uint256 => Listing) public listings;
    mapping(address => AssetInfo) public approvedAssets;
    mapping(address => uint256[]) public userListings;
    
    uint256 public nextListingId = 1;
    uint256 public marketplaceFee = 250; // 2.5% in basis points
    address public feeRecipient;
    
    address[] public allAssets;
    
    event AssetApproved(address indexed tokenContract, string name, string assetType);
    event AssetListed(uint256 indexed listingId, address indexed seller, address indexed tokenContract, uint256 amount, uint256 pricePerToken);
    event AssetSold(uint256 indexed listingId, address indexed buyer, address indexed seller, uint256 amount, uint256 totalPrice);
    event ListingCancelled(uint256 indexed listingId);
    event MarketplaceFeeUpdated(uint256 newFee);
    
    modifier onlyApprovedAsset(address tokenContract) {
        require(approvedAssets[tokenContract].isApproved, "Asset not approved");
        _;
    }
    
    modifier onlyListingOwner(uint256 listingId) {
        require(listings[listingId].seller == msg.sender, "Not listing owner");
        _;
    }
    
    modifier validListing(uint256 listingId) {
        require(listings[listingId].isActive, "Listing not active");
        _;
    }
    
    constructor(address _feeRecipient) {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }
    
    function approveAsset(
        address tokenContract,
        string memory name,
        string memory symbol,
        string memory assetType
    ) external onlyOwner {
        require(!approvedAssets[tokenContract].isApproved, "Asset already approved");
        
        approvedAssets[tokenContract] = AssetInfo({
            tokenContract: tokenContract,
            name: name,
            symbol: symbol,
            assetType: assetType,
            isApproved: true,
            createdAt: block.timestamp
        });
        
        allAssets.push(tokenContract);
        
        emit AssetApproved(tokenContract, name, assetType);
    }
    
    function createListing(
        address tokenContract,
        uint256 amount,
        uint256 pricePerToken
    ) external onlyApprovedAsset(tokenContract) whenNotPaused nonReentrant {
        require(amount > 0, "Amount must be greater than 0");
        require(pricePerToken > 0, "Price must be greater than 0");
        
        IERC20 token = IERC20(tokenContract);
        require(token.balanceOf(msg.sender) >= amount, "Insufficient token balance");
        require(token.allowance(msg.sender, address(this)) >= amount, "Insufficient allowance");
        
        uint256 listingId = nextListingId;
        // This follows the checks-effects-interactions pattern
        // aderyn-ignore-next-line(reentrancy-state-change)
        nextListingId++;
        
        // Update state before external call (checks-effects-interactions)
        // aderyn-ignore-next-line(reentrancy-state-change)
        listings[listingId] = Listing({
            seller: msg.sender,
            tokenContract: tokenContract,
            amount: amount,
            pricePerToken: pricePerToken,
            isActive: true,
            listedAt: block.timestamp
        });
        // aderyn-ignore-next-line(reentrancy-state-change)
        userListings[msg.sender].push(listingId);
        
        emit AssetListed(listingId, msg.sender, tokenContract, amount, pricePerToken);
        
        // Transfer tokens to marketplace (external call last)
        require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
    }
    
    function buyAsset(uint256 listingId, uint256 amount) 
        external 
        payable 
        validListing(listingId) 
        whenNotPaused 
        nonReentrant 
    {
        Listing storage listing = listings[listingId];
        require(amount <= listing.amount, "Amount exceeds available");
        require(msg.sender != listing.seller, "Cannot buy own listing");
        
        uint256 totalPrice = amount * listing.pricePerToken;
        require(msg.value >= totalPrice, "Insufficient payment");
        
        uint256 fee = (totalPrice * marketplaceFee) / 10000;
        uint256 sellerAmount = totalPrice - fee;
        
        // Update listing
        listing.amount -= amount;
        if (listing.amount == 0) {
            listing.isActive = false;
        }
        
        emit AssetSold(listingId, msg.sender, listing.seller, amount, totalPrice);
        
        // Transfer tokens to buyer (check return value)
        require(IERC20(listing.tokenContract).transfer(msg.sender, amount), "Token transfer failed");
        
        // Transfer payment to seller (use call pattern)
        (bool success1, ) = payable(listing.seller).call{value: sellerAmount}("");
        require(success1, "Seller payment failed");
        
        // Transfer fee to fee recipient
        if (fee > 0) {
            (bool success2, ) = payable(feeRecipient).call{value: fee}("");
            require(success2, "Fee transfer failed");
        }
        
        // Refund excess payment
        if (msg.value > totalPrice) {
            uint256 refund = msg.value - totalPrice;
            (bool success3, ) = payable(msg.sender).call{value: refund}("");
            require(success3, "Refund failed");
        }
    }
    
    function cancelListing(uint256 listingId) 
        external 
        onlyListingOwner(listingId) 
        validListing(listingId) 
        nonReentrant 
    {
        Listing storage listing = listings[listingId];
        uint256 amount = listing.amount;
        address tokenContract = listing.tokenContract;
        
        // Update state before external call (checks-effects-interactions)
        listing.isActive = false;
        listing.amount = 0;
        
        emit ListingCancelled(listingId);
        
        // Return tokens to seller (external call last)
        require(IERC20(tokenContract).transfer(listing.seller, amount), "Token transfer failed");
    }
    
    function updateListingPrice(uint256 listingId, uint256 newPricePerToken) 
        external 
        onlyListingOwner(listingId) 
        validListing(listingId) 
    {
        require(newPricePerToken > 0, "Price must be greater than 0");
        listings[listingId].pricePerToken = newPricePerToken;
    }
    
    function setMarketplaceFee(uint256 _fee) external onlyOwner {
        require(_fee <= 1000, "Fee cannot exceed 10%"); // Max 10%
        marketplaceFee = _fee;
        emit MarketplaceFeeUpdated(_fee);
    }
    
    function setFeeRecipient(address _feeRecipient) external onlyOwner {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }
    
    function getActiveListings() external view returns (uint256[] memory) {
        uint256 activeCount = 0;
        
        // Count active listings
        for (uint256 i = 1; i < nextListingId; i++) {
            if (listings[i].isActive) {
                activeCount++;
            }
        }
        
        // Create array of active listing IDs
        uint256[] memory activeListings = new uint256[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 1; i < nextListingId; i++) {
            if (listings[i].isActive) {
                activeListings[index] = i;
                index++;
            }
        }
        
        return activeListings;
    }
    
    function getUserListings(address user) external view returns (uint256[] memory) {
        return userListings[user];
    }
    
    function getAllApprovedAssets() external view returns (address[] memory) {
        return allAssets;
    }
    
    function pause() external onlyOwner {
        _pause();
    }
    
    function unpause() external onlyOwner {
        _unpause();
    }
    
    // Emergency function to withdraw stuck tokens
    function emergencyWithdraw(address tokenContract, uint256 amount) external onlyOwner {
        IERC20(tokenContract).transfer(owner(), amount);
    }
    
    // Emergency function to withdraw stuck ETH
    function emergencyWithdrawETH() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
