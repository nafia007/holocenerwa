
// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract AssetToken is ERC20, ERC20Burnable, Ownable, Pausable {
    struct AssetDetails {
        string assetType;
        string description;
        string location;
        uint256 totalValue;
        uint256 expectedROI;
        string riskLevel;
        bool isActive;
    }
    
    AssetDetails public assetDetails;
    uint256 public constant MAX_SUPPLY = 1000000 * 10**18; // 1M tokens max
    uint256 public minInvestment;
    uint256 public fundingDeadline;
    uint256 public fundingTarget;
    uint256 public totalRaised;
    uint256 public mintingFeePercentage = 1000; // 10% in basis points
    address public feeRecipient;
    
    mapping(address => uint256) public investorBalances;
    address[] public investors;
    
    event InvestmentMade(address indexed investor, uint256 amount, uint256 tokens);
    event DividendDistributed(uint256 totalAmount, uint256 perToken);
    event AssetDetailsUpdated();
    event MintingFeeCollected(address indexed payer, uint256 feeAmount);
    
    modifier onlyActiveAsset() {
        require(assetDetails.isActive, "Asset is not active");
        _;
    }
    
    modifier onlyDuringFunding() {
        require(block.timestamp <= fundingDeadline, "Funding period has ended");
        require(totalRaised < fundingTarget, "Funding target reached");
        _;
    }
    
    constructor(
        string memory name,
        string memory symbol,
        AssetDetails memory _assetDetails,
        uint256 _minInvestment,
        uint256 _fundingDuration,
        uint256 _fundingTarget
    ) ERC20(name, symbol) {
        assetDetails = _assetDetails;
        minInvestment = _minInvestment;
        fundingDeadline = block.timestamp + _fundingDuration;
        fundingTarget = _fundingTarget;
        feeRecipient = msg.sender; // Factory contract initially
        
        // Mint initial supply to contract
        _mint(address(this), MAX_SUPPLY);
    }
    
    function invest() external payable onlyActiveAsset onlyDuringFunding whenNotPaused {
        require(msg.value >= minInvestment, "Investment below minimum");
        
        // Calculate minting fee
        uint256 mintingFee = (msg.value * mintingFeePercentage) / 10000;
        uint256 investmentAfterFee = msg.value - mintingFee;
        
        uint256 tokens = (investmentAfterFee * MAX_SUPPLY) / fundingTarget;
        require(tokens <= balanceOf(address(this)), "Insufficient tokens available");
        
        if (investorBalances[msg.sender] == 0) {
            investors.push(msg.sender);
        }
        
        investorBalances[msg.sender] += investmentAfterFee;
        totalRaised += investmentAfterFee;
        
        // Transfer minting fee to fee recipient
        if (mintingFee > 0) {
            payable(feeRecipient).transfer(mintingFee);
            emit MintingFeeCollected(msg.sender, mintingFee);
        }
        
        _transfer(address(this), msg.sender, tokens);
        
        emit InvestmentMade(msg.sender, investmentAfterFee, tokens);
    }
    
    function distributeDividends() external payable onlyOwner {
        require(msg.value > 0, "No dividends to distribute");
        require(totalSupply() - balanceOf(address(this)) > 0, "No tokens in circulation");
        
        uint256 totalCirculating = totalSupply() - balanceOf(address(this));
        uint256 dividendPerToken = msg.value / totalCirculating;
        
        for (uint256 i = 0; i < investors.length; i++) {
            address investor = investors[i];
            uint256 investorTokens = balanceOf(investor);
            if (investorTokens > 0) {
                uint256 dividend = investorTokens * dividendPerToken;
                payable(investor).transfer(dividend);
            }
        }
        
        emit DividendDistributed(msg.value, dividendPerToken);
    }
    
    function updateAssetDetails(AssetDetails memory _newDetails) external onlyOwner {
        assetDetails = _newDetails;
        emit AssetDetailsUpdated();
    }
    
    function setMintingFee(uint256 _feePercentage) external onlyOwner {
        require(_feePercentage <= 10000, "Fee cannot exceed 100%");
        mintingFeePercentage = _feePercentage;
    }
    
    function setFeeRecipient(address _feeRecipient) external onlyOwner {
        require(_feeRecipient != address(0), "Invalid fee recipient");
        feeRecipient = _feeRecipient;
    }
    
    function withdrawFunds() external onlyOwner {
        require(block.timestamp > fundingDeadline || totalRaised >= fundingTarget, "Funding still active");
        payable(owner()).transfer(address(this).balance);
    }
    
    function pause() external onlyOwner {
        _pause();
    }
    
    function unpause() external onlyOwner {
        _unpause();
    }
    
    function getFundingProgress() external view returns (uint256) {
        return (totalRaised * 100) / fundingTarget;
    }
    
    function getInvestorCount() external view returns (uint256) {
        return investors.length;
    }
    
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal override whenNotPaused {
        super._beforeTokenTransfer(from, to, amount);
    }
}
