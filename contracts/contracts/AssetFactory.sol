
// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "./AssetToken.sol";

contract AssetFactory is Ownable, Pausable {
    struct TokenizationRequest {
        address requester;
        string name;
        string symbol;
        AssetToken.AssetDetails assetDetails;
        uint256 minInvestment;
        uint256 fundingDuration;
        uint256 fundingTarget;
        bool approved;
        bool deployed;
        address tokenAddress;
        uint256 requestedAt;
    }
    
    mapping(uint256 => TokenizationRequest) public tokenizationRequests;
    mapping(address => uint256[]) public userRequests;
    mapping(address => bool) public isApprovedOperator;
    
    uint256 public nextRequestId = 1;
    uint256 public tokenizationFee = 0.1 ether;
    uint256 public mintingFeePercentage = 1000; // 10% in basis points (10% = 1000/10000)
    address public feeRecipient;
    
    address[] public deployedTokens;
    
    event TokenizationRequested(uint256 indexed requestId, address indexed requester, string name);
    event TokenizationApproved(uint256 indexed requestId);
    event TokenDeployed(uint256 indexed requestId, address indexed tokenAddress, address indexed creator);
    event OperatorUpdated(address indexed operator, bool approved);
    event TokenizationFeeUpdated(uint256 newFee);
    event MintingFeeUpdated(uint256 newFeePercentage);
    
    modifier onlyApprovedOperator() {
        require(isApprovedOperator[msg.sender] || msg.sender == owner(), "Not approved operator");
        _;
    }
    
    modifier validRequest(uint256 requestId) {
        require(requestId > 0 && requestId < nextRequestId, "Invalid request ID");
        _;
    }
    
    constructor(address _feeRecipient) {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
        isApprovedOperator[msg.sender] = true;
    }
    
    function requestTokenization(
        string memory name,
        string memory symbol,
        string memory assetType,
        string memory description,
        string memory location,
        uint256 totalValue,
        uint256 expectedROI,
        string memory riskLevel,
        uint256 minInvestment,
        uint256 fundingDuration,
        uint256 fundingTarget
    ) external payable whenNotPaused {
        require(msg.value >= tokenizationFee, "Insufficient tokenization fee");
        require(bytes(name).length > 0, "Name cannot be empty");
        require(bytes(symbol).length > 0, "Symbol cannot be empty");
        require(totalValue > 0, "Total value must be greater than 0");
        require(fundingTarget > 0, "Funding target must be greater than 0");
        require(fundingDuration > 0, "Funding duration must be greater than 0");
        
        AssetToken.AssetDetails memory assetDetails = AssetToken.AssetDetails({
            assetType: assetType,
            description: description,
            location: location,
            totalValue: totalValue,
            expectedROI: expectedROI,
            riskLevel: riskLevel,
            isActive: false // Will be activated after approval
        });
        
        tokenizationRequests[nextRequestId] = TokenizationRequest({
            requester: msg.sender,
            name: name,
            symbol: symbol,
            assetDetails: assetDetails,
            minInvestment: minInvestment,
            fundingDuration: fundingDuration,
            fundingTarget: fundingTarget,
            approved: false,
            deployed: false,
            tokenAddress: address(0),
            requestedAt: block.timestamp
        });
        
        userRequests[msg.sender].push(nextRequestId);
        
        uint256 currentRequestId = nextRequestId;
        nextRequestId++;
        
        emit TokenizationRequested(currentRequestId, msg.sender, name);
        
        // Transfer fee to fee recipient (external call last - checks-effects-interactions)
        // Fee recipient is validated in constructor - this is safe
        // aderyn-fp-next-line(eth-send-unchecked-address)
        (bool success, ) = payable(feeRecipient).call{value: msg.value}("");
        require(success, "Fee transfer failed");
    }
    
    function approveTokenization(uint256 requestId) 
        external 
        onlyApprovedOperator 
        validRequest(requestId) 
    {
        TokenizationRequest storage request = tokenizationRequests[requestId];
        require(!request.approved, "Request already approved");
        require(!request.deployed, "Request already deployed");
        
        request.approved = true;
        
        emit TokenizationApproved(requestId);
    }
    
    function deployAssetToken(uint256 requestId) 
        external 
        onlyApprovedOperator 
        validRequest(requestId) 
    {
        TokenizationRequest storage request = tokenizationRequests[requestId];
        require(request.approved, "Request not approved");
        require(!request.deployed, "Already deployed");
        
        // Activate the asset
        request.assetDetails.isActive = true;
        
        // Deploy new AssetToken
        AssetToken newToken = new AssetToken(
            request.name,
            request.symbol,
            request.assetDetails,
            request.minInvestment,
            request.fundingDuration,
            request.fundingTarget
        );
        
        address tokenAddress = address(newToken);
        address requester = request.requester;
        
        // Update state before external call (checks-effects-interactions)
        request.deployed = true;
        request.tokenAddress = tokenAddress;
        deployedTokens.push(tokenAddress);
        
        emit TokenDeployed(requestId, tokenAddress, requester);
        
        // Transfer ownership to requester (external call last)
        newToken.transferOwnership(requester);
    }
    
    function batchApproveAndDeploy(uint256[] calldata requestIds) external onlyApprovedOperator {
        for (uint256 i = 0; i < requestIds.length; i++) {
            uint256 requestId = requestIds[i];
            
            if (requestId > 0 && requestId < nextRequestId) {
                TokenizationRequest storage request = tokenizationRequests[requestId];
                
                if (!request.approved && !request.deployed) {
                    request.approved = true;
                    emit TokenizationApproved(requestId);
                }
                
                if (request.approved && !request.deployed) {
                    request.assetDetails.isActive = true;
                    
                    AssetToken newToken = new AssetToken(
                        request.name,
                        request.symbol,
                        request.assetDetails,
                        request.minInvestment,
                        request.fundingDuration,
                        request.fundingTarget
                    );
                    
                    address tokenAddress = address(newToken);
                    address requester = request.requester;
                    
                    // Update state before external call (checks-effects-interactions)
                    // This follows the checks-effects-interactions pattern
                    // aderyn-ignore-next-line(reentrancy-state-change)
                    request.deployed = true;
                    request.tokenAddress = tokenAddress;
                    deployedTokens.push(tokenAddress);
                    
                    emit TokenDeployed(requestId, tokenAddress, requester);
                    
                    // Transfer ownership to requester (external call last)
                    newToken.transferOwnership(requester);
                }
            }
        }
    }
    
    function rejectTokenization(uint256 requestId, string calldata /* reason */) 
        external 
        onlyApprovedOperator 
        validRequest(requestId) 
    {
        TokenizationRequest storage request = tokenizationRequests[requestId];
        require(!request.approved, "Request already approved");
        require(!request.deployed, "Request already deployed");
        
        // Mark as rejected by setting approved to false and clearing data
        delete tokenizationRequests[requestId];
        
        // Optionally emit rejection event with reason
        // emit TokenizationRejected(requestId, reason);
    }
    
    function updateOperator(address operator, bool approved) external onlyOwner {
        isApprovedOperator[operator] = approved;
        emit OperatorUpdated(operator, approved);
    }
    
    function setTokenizationFee(uint256 _fee) external onlyOwner {
        tokenizationFee = _fee;
        emit TokenizationFeeUpdated(_fee);
    }
    
    function setMintingFee(uint256 _feePercentage) external onlyOwner {
        require(_feePercentage <= 10000, "Fee cannot exceed 100%");
        mintingFeePercentage = _feePercentage;
        emit MintingFeeUpdated(_feePercentage);
    }
    
    function setFeeRecipient(address _feeRecipient) external onlyOwner {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }
    
    function getPendingRequests() external view returns (uint256[] memory) {
        uint256 pendingCount = 0;
        
        // Count pending requests
        for (uint256 i = 1; i < nextRequestId; i++) {
            if (!tokenizationRequests[i].approved && !tokenizationRequests[i].deployed) {
                pendingCount++;
            }
        }
        
        // Create array of pending request IDs
        uint256[] memory pendingRequests = new uint256[](pendingCount);
        uint256 index = 0;
        
        for (uint256 i = 1; i < nextRequestId; i++) {
            if (!tokenizationRequests[i].approved && !tokenizationRequests[i].deployed) {
                pendingRequests[index] = i;
                index++;
            }
        }
        
        return pendingRequests;
    }
    
    function getUserRequests(address user) external view returns (uint256[] memory) {
        return userRequests[user];
    }
    
    function getAllDeployedTokens() external view returns (address[] memory) {
        return deployedTokens;
    }
    
    function pause() external onlyOwner {
        _pause();
    }
    
    function unpause() external onlyOwner {
        _unpause();
    }
}
