
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileCheck, BookHeart, Layers3, Coins, Percent, DollarSign, Vault } from "lucide-react";
import { Button } from "@/components/ui/button";

const TokenizationStandards = () => {
  const navigate = useNavigate();

  const standards = [
    {
      title: "ERC-721 (NFT)",
      description: "Unique non-fungible tokens perfect for tokenizing one-of-a-kind assets like art, real estate, and collectibles.",
      icon: <BookHeart className="h-8 w-8 text-indigo-500" />,
      color: "indigo",
      path: "/tokenize/real-estate-contract",
      benefits: [
        "Unique asset representation",
        "Provable ownership",
        "Transferable and tradeable",
        "Metadata and rich information"
      ]
    },
    {
      title: "ERC-1155 (Multi-Asset)",
      description: "Efficient standard supporting both fungible and non-fungible tokens in a single contract with batch operations.",
      icon: <Layers3 className="h-8 w-8 text-teal-500" />,
      color: "teal",
      path: "/tokenize/erc1155",
      benefits: [
        "Single contract for multiple types",
        "Batch transfers (gas efficient)",
        "Semi-fungible token support",
        "Gaming and mixed asset portfolios"
      ]
    },
    {
      title: "ERC-20 (Fungible)",
      description: "Standard fungible token for divisible assets like funds, shares, and commodities with wide DeFi integration.",
      icon: <Coins className="h-8 w-8 text-blue-500" />,
      color: "blue",
      path: "/tokenize/erc20",
      benefits: [
        "Fungible and divisible",
        "Wide exchange support",
        "DeFi protocol integration",
        "Simple transfer mechanics"
      ]
    },
    {
      title: "Fractional NFT",
      description: "Fractionalize high-value unique assets into tradeable shares, democratizing access to expensive investments.",
      icon: <Percent className="h-8 w-8 text-purple-500" />,
      color: "purple",
      path: "/tokenize/fractional-nft",
      benefits: [
        "Democratized investment",
        "Partial ownership trading",
        "Liquidity for high-value assets",
        "On-chain proof of shares"
      ]
    },
    {
      title: "Stablecoin",
      description: "Price-stable digital currency backed by reserves, perfect for payments, remittances, and treasury management.",
      icon: <DollarSign className="h-8 w-8 text-emerald-500" />,
      color: "emerald",
      path: "/tokenize/stablecoin",
      benefits: [
        "Price stability mechanisms",
        "Reserve management",
        "Regulatory compliance",
        "Payment system integration"
      ]
    },
    {
      title: "ERC-4626 (Vault)",
      description: "Tokenized yield-bearing vaults that automatically optimize returns with standardized deposit/withdrawal interface.",
      icon: <Vault className="h-8 w-8 text-amber-500" />,
      color: "amber",
      path: "/tokenize/erc4626",
      benefits: [
        "Automated yield strategies",
        "Standardized vault interface",
        "Cross-protocol composability",
        "Share-based accounting"
      ]
    },
    {
      title: "ERC-3643 (T-REX)",
      description: "Compliant security token standard with built-in identity verification and regulatory controls for regulated securities.",
      icon: <Shield className="h-8 w-8 text-indigo-500" />,
      color: "indigo",
      path: "/tokenize/erc3643",
      benefits: [
        "On-chain identity (KYC/AML)",
        "Transfer restrictions",
        "Regulatory compliance",
        "Automated enforcement"
      ]
    },
    {
      title: "ERC-1400",
      description: "Hybrid security token standard with advanced compliance features, document attachment, and partial fungibility.",
      icon: <FileCheck className="h-8 w-8 text-pink-500" />,
      color: "pink",
      path: "/tokenize/defi-asset",
      benefits: [
        "Document attachment",
        "Partial fungibility",
        "Controller operations",
        "Operator management"
      ]
    }
  ];
  
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4 text-white">Tokenization Standards</h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-6">
            Our platform supports the most comprehensive range of tokenization standards, 
            from basic NFTs to advanced security tokens with built-in compliance.
          </p>
          <Button 
            onClick={() => navigate('/tokenize/standards-comparison')}
            variant="outline"
            className="border-purple-600 text-purple-400 hover:bg-purple-900/20"
          >
            Compare All Standards
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {standards.map((standard, index) => (
            <Card 
              key={index} 
              className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all cursor-pointer"
              onClick={() => navigate(standard.path)}
            >
              <CardHeader className="pb-3">
                <div className={`bg-${standard.color}-950/50 p-3 rounded-lg w-fit mb-3`}>
                  {standard.icon}
                </div>
                <CardTitle className="text-white text-lg">{standard.title}</CardTitle>
                <CardDescription className="text-gray-400 text-sm">
                  {standard.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1.5">
                  {standard.benefits.map((benefit, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-start">
                      <span className={`h-1.5 w-1.5 bg-${standard.color}-500 rounded-full mr-2 mt-1.5 flex-shrink-0`}></span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TokenizationStandards;
