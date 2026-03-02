import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Vault } from "lucide-react";

const ERC4626Page = () => (
  <div className="min-h-screen bg-gradient-to-b from-amber-950 to-amber-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-amber-800/60 rounded-full p-3 mr-4">
          <Vault size={32} className="text-amber-400" />
        </div>
        <h1 className="text-3xl font-bold">ERC-4626 Tokenized Vault</h1>
      </div>
      <p className="mb-4 text-lg text-amber-100">
        Create standardized yield-bearing vaults that automatically optimize returns. 
        ERC-4626 provides a unified interface for tokenized yield strategies and asset management.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Perfect For:</h2>
        <ul className="list-disc ml-6 space-y-1 text-amber-200">
          <li>Yield-bearing vaults and automated strategies</li>
          <li>Liquidity pools and staking mechanisms</li>
          <li>Asset management products and funds</li>
          <li>Cross-protocol composable yield farming</li>
        </ul>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Advanced Features:</h2>
        <ul className="list-disc ml-6 space-y-1 text-amber-200">
          <li>Standardized deposit/withdrawal interface</li>
          <li>Automatic share calculation and rebalancing</li>
          <li>Integration with DeFi lending and farming protocols</li>
          <li>Fee structures and performance analytics</li>
        </ul>
      </div>
      <Button asChild className="bg-amber-700 hover:bg-amber-800 w-full">
        <Link to="/tokenize/submit">Create Tokenized Vault</Link>
      </Button>
    </div>
  </div>
);

export default ERC4626Page;
