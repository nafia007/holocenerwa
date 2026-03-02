import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookHeart, Layers3, Coins, Percent, DollarSign, Vault, ShieldCheck, Gem, Check, X } from "lucide-react";
import SEOHead from "@/components/SEOHead";

const StandardsComparison = () => {
  const navigate = useNavigate();

  const standards = [
    {
      id: "erc721",
      name: "ERC-721 (NFT)",
      icon: <BookHeart className="h-6 w-6 text-indigo-400" />,
      color: "indigo",
      description: "Unique non-fungible tokens for one-of-a-kind assets",
      useCases: ["Art & Collectibles", "Real Estate Deeds", "Intellectual Property", "Luxury Items"],
      fungibility: "Non-Fungible",
      compliance: "Basic",
      gasEfficiency: "Medium",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "Minimal",
      path: "/tokenize/real-estate-contract"
    },
    {
      id: "erc1155",
      name: "ERC-1155 (Multi-Asset)",
      icon: <Layers3 className="h-6 w-6 text-teal-400" />,
      color: "teal",
      description: "Single contract for fungible and non-fungible tokens",
      useCases: ["Gaming Assets", "Mixed Portfolios", "Event Tickets", "Supply Chain"],
      fungibility: "Semi-Fungible",
      compliance: "Basic",
      gasEfficiency: "High",
      batchSupport: true,
      yieldBearing: false,
      regulatory: "Minimal",
      path: "/tokenize/erc1155"
    },
    {
      id: "erc20",
      name: "ERC-20 (Fungible)",
      icon: <Coins className="h-6 w-6 text-blue-400" />,
      color: "blue",
      description: "Standard fungible tokens for divisible assets",
      useCases: ["Funds & Shares", "Commodities", "Utility Tokens", "Governance"],
      fungibility: "Fungible",
      compliance: "Basic",
      gasEfficiency: "High",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "Minimal",
      path: "/tokenize/erc20"
    },
    {
      id: "fractional-nft",
      name: "Fractional NFT",
      icon: <Percent className="h-6 w-6 text-purple-400" />,
      color: "purple",
      description: "Fractionalized ownership of high-value unique assets",
      useCases: ["Expensive Art", "Luxury Real Estate", "Rare Collectibles", "Premium IP"],
      fungibility: "Fractional",
      compliance: "Medium",
      gasEfficiency: "Medium",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "Medium",
      path: "/tokenize/fractional-nft"
    },
    {
      id: "stablecoin",
      name: "Stablecoin",
      icon: <DollarSign className="h-6 w-6 text-emerald-400" />,
      color: "emerald",
      description: "Price-stable digital currency backed by reserves",
      useCases: ["Payments", "Remittances", "Treasury", "DeFi Collateral"],
      fungibility: "Fungible",
      compliance: "High",
      gasEfficiency: "High",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "High",
      path: "/tokenize/stablecoin"
    },
    {
      id: "erc4626",
      name: "ERC-4626 (Vault)",
      icon: <Vault className="h-6 w-6 text-amber-400" />,
      color: "amber",
      description: "Tokenized yield-bearing vaults with automatic returns",
      useCases: ["Yield Farming", "Asset Management", "Liquidity Pools", "Staking"],
      fungibility: "Fungible",
      compliance: "Medium",
      gasEfficiency: "High",
      batchSupport: false,
      yieldBearing: true,
      regulatory: "Medium",
      path: "/tokenize/erc4626"
    },
    {
      id: "erc3643",
      name: "ERC-3643 (T-REX)",
      icon: <ShieldCheck className="h-6 w-6 text-indigo-400" />,
      color: "indigo",
      description: "Compliant security tokens with built-in regulations",
      useCases: ["Securities", "Equity Tokens", "Bonds", "REITs"],
      fungibility: "Fungible",
      compliance: "Very High",
      gasEfficiency: "Medium",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "Very High",
      path: "/tokenize/erc3643"
    },
    {
      id: "erc1400",
      name: "ERC-1400",
      icon: <Gem className="h-6 w-6 text-pink-400" />,
      color: "pink",
      description: "Hybrid security tokens with advanced compliance",
      useCases: ["Security Tokens", "Regulated Assets", "Institutional", "Private Equity"],
      fungibility: "Partially Fungible",
      compliance: "Very High",
      gasEfficiency: "Medium",
      batchSupport: false,
      yieldBearing: false,
      regulatory: "Very High",
      path: "/tokenize/defi-asset"
    }
  ];

  return (
    <>
      <SEOHead 
        title="Token Standards Comparison - Choose the Right Standard"
        description="Compare different tokenization standards including ERC-721, ERC-1155, ERC-20, Stablecoins, ERC-4626, ERC-3643, and more to choose the best fit for your assets."
      />
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Token Standards Comparison
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the perfect tokenization standard for your asset type. Each standard offers unique features and compliance levels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {standards.map((standard) => (
              <Card 
                key={standard.id} 
                className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all cursor-pointer"
                onClick={() => navigate(standard.path)}
              >
                <CardHeader>
                  <div className={`bg-${standard.color}-900/30 rounded-full p-3 w-fit mb-3`}>
                    {standard.icon}
                  </div>
                  <CardTitle className="text-white text-lg">{standard.name}</CardTitle>
                  <CardDescription className="text-gray-400 text-sm">
                    {standard.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 mb-2">KEY FEATURES</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Type:</span>
                        <span className="text-white">{standard.fungibility}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Gas:</span>
                        <span className="text-white">{standard.gasEfficiency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Compliance:</span>
                        <span className="text-white">{standard.compliance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Batch:</span>
                        {standard.batchSupport ? 
                          <Check className="h-4 w-4 text-green-400" /> : 
                          <X className="h-4 w-4 text-gray-600" />
                        }
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Yield:</span>
                        {standard.yieldBearing ? 
                          <Check className="h-4 w-4 text-green-400" /> : 
                          <X className="h-4 w-4 text-gray-600" />
                        }
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 mb-2">USE CASES</h4>
                    <div className="flex flex-wrap gap-1">
                      {standard.useCases.slice(0, 2).map((useCase, i) => (
                        <span 
                          key={i}
                          className={`text-xs px-2 py-1 bg-${standard.color}-900/30 text-${standard.color}-400 rounded`}
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className={`w-full bg-${standard.color}-600 hover:bg-${standard.color}-700`}
                    onClick={() => navigate(standard.path)}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Need Help Choosing?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-white">For Unique Assets</h3>
                <p className="text-gray-400 text-sm">
                  Use <span className="text-indigo-400">ERC-721</span> for one-of-a-kind items like art, real estate deeds, or collectibles.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-white">For Securities</h3>
                <p className="text-gray-400 text-sm">
                  Choose <span className="text-indigo-400">ERC-3643</span> or <span className="text-pink-400">ERC-1400</span> for compliant security tokens.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-white">For Yield Products</h3>
                <p className="text-gray-400 text-sm">
                  Select <span className="text-amber-400">ERC-4626</span> for automated yield-bearing vaults and strategies.
                </p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button 
                size="lg"
                onClick={() => navigate('/tokenize/submit')}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Start Tokenization Process
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StandardsComparison;
