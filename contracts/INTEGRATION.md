# Tokenization Contracts Integration

This document outlines the integration of enhanced tokenization contracts with 10% minting fees.

## Contract Updates

### AssetFactory.sol
- **10% Minting Fee**: Added `mintingFeePercentage` (1000 basis points = 10%)
- **Fee Recipient**: Set to `0xE164828e15f29603d98A9994F559e0d41E6317eD`
- **Fee Management**: Added `setMintingFee()` function for adjusting fees

### AssetToken.sol
- **Minting Fee Implementation**: 10% fee deducted from investment amount
- **Fee Collection**: Automatic transfer of fees to designated recipient
- **Events**: Added `MintingFeeCollected` event for transparency
- **Fee Configuration**: Adjustable fee percentage with owner controls

## Key Features

### 1. Fee Structure
- **Tokenization Fee**: 0.1 ETH (one-time submission fee)
- **Minting Fee**: 10% of investment amount
- **Fee Recipient**: `0xE164828e15f29603d98A9994F559e0d41E6317eD`

### 2. Investment Flow
1. User invests ETH into asset token
2. 10% fee automatically deducted
3. Fee transferred to recipient wallet
4. Remaining 90% used for token calculation
5. Tokens minted based on post-fee amount

### 3. Administrative Controls
- Fee percentage adjustable by contract owner
- Fee recipient can be updated
- Maximum fee cap of 100% (10000 basis points)

## Deployment Configuration

The deployment script has been updated to:
- Use the specified fee recipient wallet
- Configure 10% minting fees
- Save deployment info with fee recipient address

## Integration Benefits

1. **Revenue Generation**: 10% fee on all token minting
2. **Transparency**: All fees tracked via events
3. **Flexibility**: Adjustable fee percentages
4. **Security**: Owner-only fee management functions

## Usage Examples

### Investment with Fee
```solidity
// User invests 1 ETH
// 0.1 ETH goes to fee recipient
// 0.9 ETH used for token calculation
asset.invest{value: 1 ether}();
```

### Fee Adjustment (Owner Only)
```solidity
// Set fee to 5% (500 basis points)
asset.setMintingFee(500);
```

## Event Monitoring

Track fee collection with:
```solidity
event MintingFeeCollected(address indexed payer, uint256 feeAmount);
```

This provides full transparency and auditability of all fee transactions.