// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

// Import Zama FHE libraries (placeholder - would need actual fhEVM imports)
// import "fhevm/lib/TFHE.sol";

/**
 * @title ConfidentialAuction
 * @dev A privacy-preserving auction contract for high-value assets using FHE
 * Enables sealed-bid auctions where bid amounts remain private until reveal phase
 */
contract ConfidentialAuction is Ownable, Pausable, ReentrancyGuard {
    
    enum AuctionState {
        NotStarted,
        BiddingOpen,
        BiddingClosed,
        Revealed,
        Finalized
    }
    
    struct AssetInfo {
        string name;
        string description;
        string assetType;
        uint256 estimatedValue;
        string metadata; // IPFS hash or other metadata
    }
    
    struct ConfidentialBid {
        address bidder;
        uint256 encryptedAmount; // In real FHE: euint64 encryptedAmount
        uint256 timestamp;
        bool isRevealed;
        bool isValid;
    }
    
    AssetInfo public assetInfo;
    AuctionState public currentState;
    
    uint256 public biddingStartTime;
    uint256 public biddingEndTime;
    uint256 public revealEndTime;
    uint256 public minimumBid;
    uint256 public bidDeposit; // Required deposit to participate
    
    // Confidential bidding data
    mapping(address => ConfidentialBid) private confidentialBids;
    mapping(address => uint256) public deposits;
    address[] public bidders;
    
    // Auction results (revealed after bidding closes)
    address public highestBidder;
    uint256 public highestBid;
    address public secondHighestBidder;
    uint256 public secondHighestBid;
    
    // Access control for viewing confidential data
    mapping(address => bool) public authorizedAuditors;
    
    // Events
    event AuctionCreated(string assetName, uint256 startTime, uint256 endTime);
    event ConfidentialBidPlaced(address indexed bidder, bytes32 bidHash);
    event BidRevealed(address indexed bidder, uint256 amount);
    event AuctionFinalized(address winner, uint256 winningBid);
    event DepositWithdrawn(address bidder, uint256 amount);
    event AuditorAdded(address auditor);
    
    modifier onlyDuringBidding() {
        require(currentState == AuctionState.BiddingOpen, "Bidding is not open");
        require(block.timestamp >= biddingStartTime && block.timestamp <= biddingEndTime, "Not in bidding period");
        _;
    }
    
    modifier onlyDuringReveal() {
        require(currentState == AuctionState.BiddingClosed, "Not in reveal phase");
        require(block.timestamp <= revealEndTime, "Reveal period has ended");
        _;
    }
    
    modifier onlyAfterReveal() {
        require(currentState == AuctionState.Revealed || block.timestamp > revealEndTime, "Reveal period not ended");
        _;
    }
    
    modifier onlyAuthorizedAuditor() {
        require(authorizedAuditors[msg.sender] || msg.sender == owner(), "Not authorized auditor");
        _;
    }
    
    constructor(
        AssetInfo memory _assetInfo,
        uint256 _biddingDuration,
        uint256 _revealDuration,
        uint256 _minimumBid,
        uint256 _bidDeposit
    ) {
        assetInfo = _assetInfo;
        minimumBid = _minimumBid;
        bidDeposit = _bidDeposit;
        
        biddingStartTime = block.timestamp;
        biddingEndTime = block.timestamp + _biddingDuration;
        revealEndTime = biddingEndTime + _revealDuration;
        
        currentState = AuctionState.BiddingOpen;
        
        // Owner is automatically an authorized auditor
        authorizedAuditors[msg.sender] = true;
        
        emit AuctionCreated(_assetInfo.name, biddingStartTime, biddingEndTime);
    }
    
    /**
     * @dev Place a confidential bid with commitment
     * In real FHE implementation, the bid amount would be fully encrypted
     * @param bidCommitment Hash of (bidAmount, nonce) for later verification
     */
    function placeBid(bytes32 bidCommitment) external payable onlyDuringBidding whenNotPaused nonReentrant {
        require(msg.value >= bidDeposit, "Insufficient deposit");
        require(confidentialBids[msg.sender].bidder == address(0), "Bid already placed");
        require(bidCommitment != bytes32(0), "Invalid commitment");
        
        // Store the confidential bid
        confidentialBids[msg.sender] = ConfidentialBid({
            bidder: msg.sender,
            encryptedAmount: uint256(bidCommitment), // Store commitment hash
            timestamp: block.timestamp,
            isRevealed: false,
            isValid: true
        });
        
        deposits[msg.sender] = msg.value;
        bidders.push(msg.sender);
        
        emit ConfidentialBidPlaced(msg.sender, bidCommitment);
    }
    
    /**
     * @dev Automatically close bidding when time expires
     */
    function closeBidding() external {
        require(block.timestamp > biddingEndTime, "Bidding period not ended");
        require(currentState == AuctionState.BiddingOpen, "Bidding already closed");
        
        currentState = AuctionState.BiddingClosed;
    }
    
    /**
     * @dev Reveal bid (for comparison purposes - in full FHE this would be automatic)
     * In real implementation, FHE would allow computation without revealing individual bids
     */
    function revealBid(uint256 actualBidAmount, uint256 nonce) external onlyDuringReveal {
        ConfidentialBid storage bid = confidentialBids[msg.sender];
        require(bid.bidder == msg.sender, "No bid found");
        require(!bid.isRevealed, "Bid already revealed");
        require(actualBidAmount >= minimumBid, "Revealed bid below minimum");
        
        // Verify the bid commitment matches
        bytes32 commitment = keccak256(abi.encode(actualBidAmount, nonce));
        require(commitment == bytes32(bid.encryptedAmount), "Bid commitment mismatch");
        
        bid.isRevealed = true;
        
        // Update highest bidders
        if (actualBidAmount > highestBid) {
            secondHighestBidder = highestBidder;
            secondHighestBid = highestBid;
            highestBidder = msg.sender;
            highestBid = actualBidAmount;
        } else if (actualBidAmount > secondHighestBid) {
            secondHighestBidder = msg.sender;
            secondHighestBid = actualBidAmount;
        }
        
        emit BidRevealed(msg.sender, actualBidAmount);
    }
    
    /**
     * @dev Finalize auction and determine winner
     */
    function finalizeAuction() external onlyAfterReveal onlyOwner {
        require(currentState != AuctionState.Finalized, "Auction already finalized");
        
        currentState = AuctionState.Finalized;
        
        if (highestBidder != address(0)) {
            emit AuctionFinalized(highestBidder, highestBid);
        }
        
        // Transfer funds to owner (asset seller)
        if (highestBid > 0) {
            (bool success, ) = payable(owner()).call{value: highestBid}("");
            require(success, "ETH transfer failed");
        }
    }
    
    /**
     * @dev Withdraw deposit for non-winning bidders
     */
    function withdrawDeposit() external nonReentrant {
        require(currentState == AuctionState.Finalized, "Auction not finalized");
        require(msg.sender != highestBidder, "Winner cannot withdraw deposit");
        require(deposits[msg.sender] > 0, "No deposit to withdraw");
        
        uint256 depositAmount = deposits[msg.sender];
        deposits[msg.sender] = 0;
        
        emit DepositWithdrawn(msg.sender, depositAmount);
        
        (bool success, ) = payable(msg.sender).call{value: depositAmount}("");
        require(success, "ETH transfer failed");
    }
    
    /**
     * @dev View confidential bid (only for authorized auditors)
     */
    function viewConfidentialBid(address bidder) external view onlyAuthorizedAuditor returns (uint256, uint256, bool) {
        ConfidentialBid memory bid = confidentialBids[bidder];
        return (bid.encryptedAmount, bid.timestamp, bid.isRevealed);
    }
    
    /**
     * @dev Add authorized auditor
     */
    function addAuditor(address auditor) external onlyOwner {
        require(auditor != address(0), "Invalid auditor address");
        authorizedAuditors[auditor] = true;
        emit AuditorAdded(auditor);
    }
    
    /**
     * @dev Remove authorized auditor
     */
    function removeAuditor(address auditor) external onlyOwner {
        authorizedAuditors[auditor] = false;
    }
    
    /**
     * @dev Get auction status and public information
     */
    function getAuctionStatus() external view returns (
        AuctionState state,
        uint256 bidCount,
        uint256 timeLeft,
        uint256 minBid
    ) {
        uint256 timeLeft_;
        if (currentState == AuctionState.BiddingOpen && block.timestamp <= biddingEndTime) {
            timeLeft_ = biddingEndTime - block.timestamp;
        } else if (currentState == AuctionState.BiddingClosed && block.timestamp <= revealEndTime) {
            timeLeft_ = revealEndTime - block.timestamp;
        } else {
            timeLeft_ = 0;
        }
        
        return (currentState, bidders.length, timeLeft_, minimumBid);
    }
    
    /**
     * @dev Get list of bidders (public information)
     */
    function getBidders() external view returns (address[] memory) {
        return bidders;
    }
    
    /**
     * @dev Check if auction has ended
     */
    function hasAuctionEnded() external view returns (bool) {
        return currentState == AuctionState.Finalized || block.timestamp > revealEndTime;
    }
    
    /**
     * @dev Emergency pause
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Get asset information
     */
    function getAssetInfo() external view returns (AssetInfo memory) {
        return assetInfo;
    }
}