
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Coins } from "lucide-react";

const ERC20TokenPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-blue-800/50 rounded-full p-3 mr-4">
          <Coins size={32} className="text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold">ERC-20 Token Contract</h1>
      </div>
      <p className="mb-4 text-lg text-blue-100">
        Tokenize fungible assets—like funds, shares, or commodities—using the Ethereum ERC-20 standard.
        ERC-20 tokens enable flexible transfers, liquidity, and integration across DeFi platforms.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Ideal For:</h2>
        <ul className="list-disc ml-6 space-y-1 text-blue-200">
          <li>Fractionalizing ownership of real estate or funds</li>
          <li>Issuing utility or governance tokens</li>
          <li>Tokenizing commodity pools or baskets</li>
        </ul>
      </div>
      <p className="mb-8 text-blue-200">
        Our team will guide you through the compliance and technical process of deploying and managing ERC-20 assets.
      </p>
      <Button asChild className="bg-blue-700 hover:bg-blue-800 w-full">
        <Link to="/tokenize/submit">Start ERC-20 Tokenization</Link>
      </Button>
    </div>
  </div>
);

export default ERC20TokenPage;
