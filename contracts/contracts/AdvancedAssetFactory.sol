// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/proxy/Clones.sol";
import "./AssetToken.sol";
import "./ConfidentialAssetToken.sol";
import "./ConfidentialAuction.sol";

/**
 * @title AdvancedAssetFactory
 * @dev Factory contract for deploying various types of asset tokenization contracts
 * Supports standard ERC-20, confidential tokens, auctions, and other advanced contract types
 */
contract AdvancedAssetFactory is Ownable, Pausable {
    
    enum ContractType {
        STANDARD_ERC20,
        CONFIDENTIAL_ERC20,
        CONFIDENTIAL_AUCTION,
        FRACTIONAL_NFT,
        MULTI_TOKEN,
        GOVERNANCE_TOKEN
    }
    
    struct DeploymentRequest {
        address requester;
        ContractType contractType;
        string name;
        string symbol;
        bytes parameters; // Encoded parameters specific to contract type
        bool approved;
        bool deployed;
        address deployedContract;
        uint256 requestedAt;
        uint256 deployedAt;
    }
    
    // Template contracts for cloning
    address public standardTokenTemplate;
    address public confidentialTokenTemplate;
    address public auctionTemplate;
    
    // State management
    mapping(uint256 => DeploymentRequest) public deploymentRequests;
    mapping(address => uint256[]) public userRequests;
    mapping(address => bool) public authorizedOperators;
    
    uint256 public nextRequestId = 1;
    uint256 public deploymentFee = 0.1 ether;
    address public feeRecipient;
    
    // Deployed contracts tracking
    address[] public deployedContracts;
    mapping(ContractType => address[]) public contractsByType;
    
    // Events
    event DeploymentRequested(uint256 indexed requestId, address indexed requester, ContractType contractType, string name);
    event DeploymentApproved(uint256 indexed requestId, address indexed approver);
    event ContractDeployed(uint256 indexed requestId, address indexed deployedContract, ContractType contractType);
    event TemplateUpdated(ContractType contractType, address newTemplate);
    event OperatorUpdated(address indexed operator, bool approved);
    
    modifier onlyAuthorizedOperator() {
        require(authorizedOperators[msg.sender] || msg.sender == owner(), "Not authorized operator");
        _;
    }
    
    modifier validRequest(uint256 requestId) {
        require(requestId > 0 && requestId < nextRequestId, "Invalid request ID");
        _;
    }
    
    constructor(address _feeRecipient) {
        feeRecipient = _feeRecipient;
        authorizedOperators[msg.sender] = true;
    }
    
    /**
     * @dev Request deployment of a standard ERC-20 asset token
     */
    function requestStandardTokenDeployment(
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
        require(msg.value >= deploymentFee, "Insufficient deployment fee");
        
        AssetToken.AssetDetails memory assetDetails = AssetToken.AssetDetails({
            assetType: assetType,
            description: description,
            location: location,
            totalValue: totalValue,
            expectedROI: expectedROI,
            riskLevel: riskLevel,
            isActive: false
        });
        
        bytes memory parameters = abi.encode(
            assetDetails,
            minInvestment,
            fundingDuration,
            fundingTarget
        );
        
        _createDeploymentRequest(
            ContractType.STANDARD_ERC20,
            name,
            symbol,
            parameters
        );
    }
    
    /**
     * @dev Request deployment of a confidential asset token
     */
    function requestConfidentialTokenDeployment(
        string memory name,
        string memory symbol,
        string memory assetType,
        string memory description,
        uint256 fundingTarget,
        uint256 fundingDuration,
        uint256 minInvestment,
        bytes memory encryptionParams
    ) external payable whenNotPaused {
        require(msg.value >= deploymentFee, "Insufficient deployment fee");
        
        bytes memory parameters = abi.encode(
            assetType,
            description,
            fundingTarget,
            fundingDuration,
            minInvestment,
            encryptionParams
        );
        
        _createDeploymentRequest(
            ContractType.CONFIDENTIAL_ERC20,
            name,
            symbol,
            parameters
        );
    }
    
    /**
     * @dev Request deployment of a confidential auction
     */
    function requestConfidentialAuctionDeployment(
        string memory assetName,
        string memory description,
        string memory assetType,
        uint256 estimatedValue,
        string memory metadata,
        uint256 biddingDuration,
        uint256 revealDuration,
        uint256 minimumBid,
        uint256 bidDeposit
    ) external payable whenNotPaused {
        require(msg.value >= deploymentFee, "Insufficient deployment fee");
        
        bytes memory parameters = abi.encode(
            assetName,
            description,
            assetType,
            estimatedValue,
            metadata,
            biddingDuration,
            revealDuration,
            minimumBid,
            bidDeposit
        );
        
        _createDeploymentRequest(
            ContractType.CONFIDENTIAL_AUCTION,
            assetName,
            "AUCTION",
            parameters
        );
    }
    
    /**
     * @dev Internal function to create deployment request
     */
    function _createDeploymentRequest(
        ContractType contractType,
        string memory name,
        string memory symbol,
        bytes memory parameters
    ) internal {
        deploymentRequests[nextRequestId] = DeploymentRequest({
            requester: msg.sender,
            contractType: contractType,
            name: name,
            symbol: symbol,
            parameters: parameters,
            approved: false,
            deployed: false,
            deployedContract: address(0),
            requestedAt: block.timestamp,
            deployedAt: 0
        });
        
        userRequests[msg.sender].push(nextRequestId);
        
        // Transfer fee to recipient with address validation
        require(feeRecipient != address(0), "Invalid fee recipient");
        (bool success, ) = payable(feeRecipient).call{value: msg.value}("");
        require(success, "Fee transfer failed");
        
        emit DeploymentRequested(nextRequestId, msg.sender, contractType, name);
        nextRequestId++;
    }
    
    /**
     * @dev Approve deployment request
     */
    function approveDeployment(uint256 requestId) external onlyAuthorizedOperator validRequest(requestId) {
        DeploymentRequest storage request = deploymentRequests[requestId];
        require(!request.approved, "Request already approved");
        require(!request.deployed, "Request already deployed");
        
        request.approved = true;
        emit DeploymentApproved(requestId, msg.sender);
    }
    
    /**
     * @dev Deploy approved contract
     */
    function deployContract(uint256 requestId) external onlyAuthorizedOperator validRequest(requestId) {
        DeploymentRequest storage request = deploymentRequests[requestId];
        require(request.approved, "Request not approved");
        require(!request.deployed, "Already deployed");
        
        // Mark as deployed before external calls (checks-effects-interactions)
        request.deployed = true;
        request.deployedAt = block.timestamp;
        
        address deployedContract;
        
        if (request.contractType == ContractType.STANDARD_ERC20) {
            deployedContract = _deployStandardToken(request);
        } else if (request.contractType == ContractType.CONFIDENTIAL_ERC20) {
            deployedContract = _deployConfidentialToken(request);
        } else if (request.contractType == ContractType.CONFIDENTIAL_AUCTION) {
            deployedContract = _deployConfidentialAuction(request);
        } else {
            revert("Unsupported contract type");
        }
        
        request.deployedContract = deployedContract;
        deployedContracts.push(deployedContract);
        contractsByType[request.contractType].push(deployedContract);
        
        emit ContractDeployed(requestId, deployedContract, request.contractType);
    }
    
    /**
     * @dev Deploy standard ERC-20 asset token
     */
    function _deployStandardToken(DeploymentRequest memory request) internal returns (address) {
        (
            AssetToken.AssetDetails memory assetDetails,
            uint256 minInvestment,
            uint256 fundingDuration,
            uint256 fundingTarget
        ) = abi.decode(request.parameters, (AssetToken.AssetDetails, uint256, uint256, uint256));
        
        // Activate the asset for deployment
        assetDetails.isActive = true;
        
        AssetToken newToken = new AssetToken(
            request.name,
            request.symbol,
            assetDetails,
            minInvestment,
            fundingDuration,
            fundingTarget
        );
        
        address tokenAddress = address(newToken);
        address requester = request.requester;
        
        // Transfer ownership to requester (external call last)
        newToken.transferOwnership(requester);
        
        return tokenAddress;
    }
    
    /**
     * @dev Deploy confidential asset token
     */
    function _deployConfidentialToken(DeploymentRequest memory request) internal returns (address) {
        (
            string memory assetType,
            string memory description,
            uint256 fundingTarget,
            uint256 fundingDuration,
            uint256 minInvestment,
            bytes memory encryptionParamsUnused // Unused - placeholder for future encryption functionality
        ) = abi.decode(request.parameters, (string, string, uint256, uint256, uint256, bytes));
        
        // Prevent unused variable warning
        (encryptionParamsUnused);
        
        ConfidentialAssetToken.AssetDetails memory assetDetails = ConfidentialAssetToken.AssetDetails({
            assetType: assetType,
            description: description,
            location: "",
            totalValue: fundingTarget,
            expectedROI: 0,
            riskLevel: "Medium",
            isActive: true
        });
        
        ConfidentialAssetToken newToken = new ConfidentialAssetToken(
            request.name,
            request.symbol,
            assetDetails,
            fundingTarget,
            fundingDuration,
            minInvestment
        );
        
        address tokenAddress = address(newToken);
        address requester = request.requester;
        
        // Transfer ownership to requester (external call last)
        newToken.transferOwnership(requester);
        
        return tokenAddress;
    }
    
    /**
     * @dev Deploy confidential auction
     */
    function _deployConfidentialAuction(DeploymentRequest memory request) internal returns (address) {
        (
            string memory assetName,
            string memory description,
            string memory assetType,
            uint256 estimatedValue,
            string memory metadata,
            uint256 biddingDuration,
            uint256 revealDuration,
            uint256 minimumBid,
            uint256 bidDeposit
        ) = abi.decode(request.parameters, (string, string, string, uint256, string, uint256, uint256, uint256, uint256));
        
        ConfidentialAuction.AssetInfo memory assetInfo = ConfidentialAuction.AssetInfo({
            name: assetName,
            description: description,
            assetType: assetType,
            estimatedValue: estimatedValue,
            metadata: metadata
        });
        
        ConfidentialAuction newAuction = new ConfidentialAuction(
            assetInfo,
            biddingDuration,
            revealDuration,
            minimumBid,
            bidDeposit
        );
        
        address auctionAddress = address(newAuction);
        address requester = request.requester;
        
        // Transfer ownership to requester (external call last)
        newAuction.transferOwnership(requester);
        
        return auctionAddress;
    }
    
    /**
     * @dev Batch approve and deploy multiple requests
     */
    function batchApproveAndDeploy(uint256[] calldata requestIds) external onlyAuthorizedOperator {
        for (uint256 i = 0; i < requestIds.length; i++) {
            uint256 requestId = requestIds[i];
            
            if (requestId > 0 && requestId < nextRequestId) {
                DeploymentRequest storage request = deploymentRequests[requestId];
                
                if (!request.approved && !request.deployed) {
                    // Apply checks-effects-interactions pattern
                    // State change before external call - this is correct pattern
                    // aderyn-ignore-next-line(reentrancy-state-change)
                    request.approved = true;
                    emit DeploymentApproved(requestId, msg.sender);
                    
                    // Deploy contract after state changes
                    if (!request.deployed) {
                        this.deployContract(requestId);
                    }
                }
            }
        }
    }
    
    /**
     * @dev Get deployment requests by status
     */
    function getRequestsByStatus(bool approved, bool deployed) external view returns (uint256[] memory) {
        uint256 count = 0;
        
        // Count matching requests
        for (uint256 i = 1; i < nextRequestId; i++) {
            if (deploymentRequests[i].approved == approved && deploymentRequests[i].deployed == deployed) {
                count++;
            }
        }
        
        // Build array
        uint256[] memory matchingRequests = new uint256[](count);
        uint256 index = 0;
        
        for (uint256 i = 1; i < nextRequestId; i++) {
            if (deploymentRequests[i].approved == approved && deploymentRequests[i].deployed == deployed) {
                matchingRequests[index] = i;
                index++;
            }
        }
        
        return matchingRequests;
    }
    
    /**
     * @dev Get contracts by type
     */
    function getContractsByType(ContractType contractType) external view returns (address[] memory) {
        return contractsByType[contractType];
    }
    
    /**
     * @dev Update contract templates
     */
    function updateTemplate(ContractType contractType, address newTemplate) external onlyOwner {
        if (contractType == ContractType.STANDARD_ERC20) {
            standardTokenTemplate = newTemplate;
        } else if (contractType == ContractType.CONFIDENTIAL_ERC20) {
            confidentialTokenTemplate = newTemplate;
        } else if (contractType == ContractType.CONFIDENTIAL_AUCTION) {
            auctionTemplate = newTemplate;
        }
        
        emit TemplateUpdated(contractType, newTemplate);
    }
    
    /**
     * @dev Update operator authorization
     */
    function updateOperator(address operator, bool approved) external onlyOwner {
        authorizedOperators[operator] = approved;
        emit OperatorUpdated(operator, approved);
    }
    
    /**
     * @dev Set deployment fee
     */
    function setDeploymentFee(uint256 _fee) external onlyOwner {
        deploymentFee = _fee;
    }
    
    /**
     * @dev Set fee recipient
     */
    function setFeeRecipient(address _feeRecipient) external onlyOwner {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }
    
    /**
     * @dev Get user requests
     */
    function getUserRequests(address user) external view returns (uint256[] memory) {
        return userRequests[user];
    }
    
    /**
     * @dev Get all deployed contracts
     */
    function getAllDeployedContracts() external view returns (address[] memory) {
        return deployedContracts;
    }
    
    /**
     * @dev Pause contract
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }
}