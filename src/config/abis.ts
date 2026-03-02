// Contract ABIs for frontend integration
// These are simplified ABIs containing only the functions we need to interact with

export const ASSET_FACTORY_ABI = [
  // Read functions
  "function tokenizationRequests(uint256) view returns (address requester, string name, string symbol, tuple(string assetType, string description, string location, uint256 totalValue, uint256 expectedROI, string riskLevel, bool isActive) assetDetails, uint256 minInvestment, uint256 fundingDuration, uint256 fundingTarget, bool approved, bool deployed, address tokenAddress, uint256 requestedAt)",
  "function userRequests(address, uint256) view returns (uint256)",
  "function deployedTokens(uint256) view returns (address)",
  "function nextRequestId() view returns (uint256)",
  "function tokenizationFee() view returns (uint256)",
  "function mintingFeePercentage() view returns (uint256)",
  "function feeRecipient() view returns (address)",
  
  // Write functions
  "function requestTokenization(string name, string symbol, string assetType, string description, string location, uint256 totalValue, uint256 expectedROI, string riskLevel, uint256 minInvestment, uint256 fundingDuration, uint256 fundingTarget) payable",
  "function approveRequest(uint256 requestId)",
  "function deployToken(uint256 requestId) returns (address)",
  "function rejectRequest(uint256 requestId)",
  
  // Events
  "event TokenizationRequested(uint256 indexed requestId, address indexed requester, string name)",
  "event TokenizationApproved(uint256 indexed requestId)",
  "event TokenDeployed(uint256 indexed requestId, address indexed tokenAddress, address indexed creator)",
];

export const ASSET_MARKETPLACE_ABI = [
  // Read functions
  "function listings(uint256) view returns (address seller, address tokenContract, uint256 amount, uint256 pricePerToken, bool isActive, uint256 listedAt)",
  "function approvedAssets(address) view returns (address tokenContract, string name, string symbol, string assetType, bool isApproved, uint256 createdAt)",
  "function userListings(address, uint256) view returns (uint256)",
  "function nextListingId() view returns (uint256)",
  "function marketplaceFee() view returns (uint256)",
  "function feeRecipient() view returns (address)",
  "function allAssets(uint256) view returns (address)",
  
  // Write functions
  "function approveAsset(address tokenContract, string name, string symbol, string assetType)",
  "function createListing(address tokenContract, uint256 amount, uint256 pricePerToken)",
  "function buyTokens(uint256 listingId, uint256 amount) payable",
  "function cancelListing(uint256 listingId)",
  
  // Events
  "event AssetApproved(address indexed tokenContract, string name, string assetType)",
  "event AssetListed(uint256 indexed listingId, address indexed seller, address indexed tokenContract, uint256 amount, uint256 pricePerToken)",
  "event AssetSold(uint256 indexed listingId, address indexed buyer, address indexed seller, uint256 amount, uint256 totalPrice)",
  "event ListingCancelled(uint256 indexed listingId)",
];

export const ASSET_TOKEN_ABI = [
  // ERC20 standard functions
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  
  // Asset-specific functions
  "function assetDetails() view returns (string assetType, string description, string location, uint256 totalValue, uint256 expectedROI, string riskLevel, bool isActive)",
  "function minInvestment() view returns (uint256)",
  "function fundingDeadline() view returns (uint256)",
  "function fundingTarget() view returns (uint256)",
  "function totalRaised() view returns (uint256)",
  "function mintingFeePercentage() view returns (uint256)",
  "function feeRecipient() view returns (address)",
  "function investorBalances(address) view returns (uint256)",
  "function investors(uint256) view returns (address)",
  "function MAX_SUPPLY() view returns (uint256)",
  
  // Write functions
  "function invest() payable",
  "function distributeDividends() payable",
  "function activateAsset()",
  "function pauseAsset()",
  "function setMintingFee(uint256 newFeePercentage)",
  "function setFeeRecipient(address newRecipient)",
  
  // Events
  "event InvestmentMade(address indexed investor, uint256 amount, uint256 tokens)",
  "event DividendDistributed(uint256 totalAmount, uint256 perToken)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
];
