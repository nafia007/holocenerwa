# Smart Contract Deployment Guide - Polygon Amoy Testnet

## Prerequisites

1. **Node.js and npm** installed on your system
2. **MetaMask wallet** with a funded account
3. **Test MATIC** for Polygon Amoy testnet

## Step 1: Get Test MATIC

Visit the Polygon Amoy faucet to get test tokens:
- https://faucet.polygon.technology/

Connect your wallet and request test MATIC.

## Step 2: Configure Environment Variables

Edit `contracts/.env` file with your actual values:

```bash
# Your wallet private key (NEVER share this!)
PRIVATE_KEY=your_actual_private_key_without_0x_prefix

# Polygon Amoy RPC URL (default is provided, or use your own from Alchemy/Infura)
AMOY_RPC_URL=https://rpc-amoy.polygon.technology/

# Get your API key from https://polygonscan.com/
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

### How to get your private key from MetaMask:
1. Open MetaMask
2. Click on the three dots menu
3. Select "Account Details"
4. Click "Export Private Key"
5. Enter your password
6. Copy the private key (without the 0x prefix)

**⚠️ SECURITY WARNING:** Never commit your `.env` file or share your private key!

## Step 3: Install Dependencies

Navigate to the contracts directory and install dependencies:

```bash
cd contracts
npm install
```

## Step 4: Compile Contracts

Compile the smart contracts to check for any errors:

```bash
npm run compile
```

You should see a success message with the compiled contracts.

## Step 5: Deploy to Polygon Amoy

Deploy the contracts to the Amoy testnet:

```bash
npm run deploy:amoy
```

This will deploy:
- AssetFactory contract
- AssetMarketplace contract
- Sample AssetToken for testing

## Step 6: Save Deployment Information

After successful deployment, you'll see output like:

```
=== Deployment Summary ===
AssetFactory: 0x1234...
AssetMarketplace: 0x5678...
Sample AssetToken: 0x9abc...
```

The deployment info is automatically saved to `contracts/deployment-info.json`.

## Step 7: Update Frontend Configuration

Copy the contract addresses from `deployment-info.json` and update `src/config/contractConfig.ts`:

```typescript
export const CONTRACT_CONFIG = {
  FEE_RECIPIENT: "0xE164828e15f29603d98A9994F559e0d41E6317eD",
  ASSET_FACTORY: "0xYourAssetFactoryAddress",
  ASSET_MARKETPLACE: "0xYourAssetMarketplaceAddress",
  // ... rest of config
};
```

## Step 8: Verify Contracts (Optional but Recommended)

Verify your contracts on PolygonScan for transparency:

```bash
npx hardhat verify --network amoy <CONTRACT_ADDRESS>
```

Example:
```bash
npx hardhat verify --network amoy 0x1234567890abcdef1234567890abcdef12345678
```

## Troubleshooting

### "Insufficient funds" error
- Make sure your wallet has enough test MATIC from the faucet
- Wait a few minutes for the faucet transaction to confirm

### "Invalid API Key" error
- Check that your POLYGONSCAN_API_KEY is correct in `.env`
- Get a free API key from https://polygonscan.com/

### RPC errors
- Try using a different RPC URL (Alchemy, Infura, or QuickNode)
- Check your internet connection

## Next Steps

After successful deployment:

1. ✅ Test the contracts on the Amoy testnet
2. ✅ Integrate the contract addresses in your frontend
3. ✅ Test all tokenization flows
4. ✅ When ready, deploy to Polygon mainnet using `npm run deploy:polygon`

## Important Notes

- **Testnet vs Mainnet**: Always test thoroughly on Amoy before deploying to mainnet
- **Gas Fees**: Testnet transactions are free, but mainnet requires real MATIC
- **Security**: Never share your private key or commit the `.env` file
- **Backup**: Save your deployment addresses and transaction hashes

## Network Information

**Polygon Amoy Testnet:**
- Chain ID: 80002
- RPC URL: https://rpc-amoy.polygon.technology/
- Explorer: https://amoy.polygonscan.com/
- Faucet: https://faucet.polygon.technology/

## Support

If you encounter issues:
1. Check the Hardhat documentation: https://hardhat.org/docs
2. Visit Polygon documentation: https://docs.polygon.technology/
3. Review the contract code in the `contracts/` directory
