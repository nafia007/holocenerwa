import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Layers3 } from "lucide-react";

const ERC1155Page = () => (
  <div className="min-h-screen bg-gradient-to-b from-teal-950 to-teal-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-teal-800/60 rounded-full p-3 mr-4">
          <Layers3 size={32} className="text-teal-400" />
        </div>
        <h1 className="text-3xl font-bold">ERC-1155 Multi-Asset Contract</h1>
      </div>
      <p className="mb-4 text-lg text-teal-100">
        Deploy a single contract that supports both fungible and non-fungible tokens. 
        ERC-1155 enables batch transfers, reducing gas costs and improving efficiency.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Ideal For:</h2>
        <ul className="list-disc ml-6 space-y-1 text-teal-200">
          <li>Gaming assets (items, currencies, collectibles)</li>
          <li>Mixed asset portfolios (stocks, bonds, commodities)</li>
          <li>Event tickets and membership passes</li>
          <li>Supply chain and inventory management</li>
        </ul>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Key Benefits:</h2>
        <ul className="list-disc ml-6 space-y-1 text-teal-200">
          <li>Single contract for unlimited token types</li>
          <li>Batch operations for gas efficiency</li>
          <li>Safe transfer callbacks and metadata URIs</li>
          <li>Atomic swaps and trading flexibility</li>
        </ul>
      </div>
      <Button asChild className="bg-teal-700 hover:bg-teal-800 w-full">
        <Link to="/tokenize/submit">Deploy Multi-Asset Contract</Link>
      </Button>
    </div>
  </div>
);

export default ERC1155Page;
