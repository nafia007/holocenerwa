
# Tokenized Assets Smart Contracts

This repository contains the smart contracts for a tokenized real-world assets marketplace platform.

## Contracts Overview

### AssetToken.sol
ERC20-based token representing fractional ownership of real-world assets.

**Features:**
- Fractional ownership through ERC20 tokens
- Funding campaigns with deadlines and targets
- Dividend distribution to token holders
- Risk assessment and ROI tracking
- Pausable functionality for emergency stops

### AssetMarketplace.sol
Decentralized marketplace for trading asset tokens.

**Features:**
- Secondary market for asset tokens
- Listing creation and management
- Automated fee collection (2.5% default)
- Asset approval system
- Emergency controls

### AssetFactory.sol
Factory contract for creating new asset tokens through a governance process.

**Features:**
- Tokenization request system
- Approval workflow for new assets
- Batch processing capabilities
- Operator management
- Fee collection for tokenization requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd contracts
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Compilation

```bash
npm run compile
```

### Testing

```bash
npm run test
```

### Deployment

#### Local Development
1. Start local Hardhat node:
```bash
npm run node
```

2. Deploy to local network:
```bash
npm run deploy:local
```

#### Testnet Deployment
```bash
npm run deploy:sepolia
```

#### Mainnet Deployment
```bash
npm run deploy:polygon
```

## Contract Architecture

```
AssetFactory
├── Creates AssetToken instances
├── Manages tokenization requests
└── Handles approval workflow

AssetToken (ERC20)
├── Represents fractional asset ownership
├── Manages funding campaigns
├── Distributes dividends
└── Tracks asset metadata

AssetMarketplace
├── Secondary trading platform
├── Listing management
├── Fee collection
└── Asset approval system
```

## Usage Examples

### Creating a Tokenization Request

```javascript
const assetFactory = await ethers.getContractAt("AssetFactory", factoryAddress);

await assetFactory.requestTokenization(
  "Premium Real Estate Token",  // name
  "PRET",                       // symbol
  "Real Estate",               // assetType
  "Luxury commercial property", // description
  "Manhattan, NY",             // location
  ethers.utils.parseEther("1000000"), // totalValue
  1200,                        // expectedROI (12%)
  "Low",                       // riskLevel
  ethers.utils.parseEther("10"), // minInvestment
  30 * 24 * 60 * 60,          // fundingDuration (30 days)
  ethers.utils.parseEther("500000"), // fundingTarget
  { value: ethers.utils.parseEther("0.1") } // tokenizationFee
);
```

### Investing in an Asset

```javascript
const assetToken = await ethers.getContractAt("AssetToken", tokenAddress);

await assetToken.invest({
  value: ethers.utils.parseEther("50") // Investment amount
});
```

### Creating a Marketplace Listing

```javascript
const marketplace = await ethers.getContractAt("AssetMarketplace", marketplaceAddress);
const assetToken = await ethers.getContractAt("AssetToken", tokenAddress);

// Approve marketplace to spend tokens
await assetToken.approve(marketplace.address, ethers.utils.parseEther("100"));

// Create listing
await marketplace.createListing(
  tokenAddress,                    // tokenContract
  ethers.utils.parseEther("50"),   // amount
  ethers.utils.parseEther("1.1")   // pricePerToken
);
```

### Buying from Marketplace

```javascript
const marketplace = await ethers.getContractAt("AssetMarketplace", marketplaceAddress);

await marketplace.buyAsset(
  1,                              // listingId
  ethers.utils.parseEther("10"),  // amount
  {
    value: ethers.utils.parseEther("11") // totalPrice (10 tokens * 1.1 ETH)
  }
);
```

## Security Features

- **ReentrancyGuard**: Protection against reentrancy attacks
- **Pausable**: Emergency stop functionality
- **Ownable**: Access control for administrative functions
- **Row Level Security**: Proper access controls for different user roles

## Gas Optimization

- Efficient storage patterns
- Batch operations where applicable
- Optimized for common use cases

## Testing

The test suite covers:
- Contract deployment and initialization
- Investment flows and validations
- Marketplace operations
- Edge cases and error conditions
- Gas usage optimization

Run specific tests:
```bash
npx hardhat test test/AssetToken.test.js
npx hardhat test test/AssetMarketplace.test.js
```

## Verification

After deployment, verify contracts on block explorers:
```bash
npm run verify <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

## License

MIT License - see LICENSE file for details.
