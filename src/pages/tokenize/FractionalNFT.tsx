
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Percent } from "lucide-react";

const FractionalNFTPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-purple-950 to-purple-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-purple-800/60 rounded-full p-3 mr-4">
          <Percent size={32} className="text-purple-400" />
        </div>
        <h1 className="text-3xl font-bold">Fractional NFT Contract</h1>
      </div>
      <p className="mb-4 text-lg text-purple-100">
        Own and trade shares of unique assets such as art, collectibles, or property through fractionalized NFTs.
        Each token represents a portion of a whole—making high-value assets accessible to all.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Key Benefits:</h2>
        <ul className="list-disc ml-6 space-y-1 text-purple-200">
          <li>Democratized investment in high-value assets</li>
          <li>On-chain proof of ownership and transferability</li>
          <li>Tailored to art, collectibles, and specialized real estate</li>
        </ul>
      </div>
      <p className="mb-8 text-purple-200">
        We handle the smart contract framework and compliance details so you can focus on growing your community.
      </p>
      <Button asChild className="bg-purple-700 hover:bg-purple-800 w-full">
        <Link to="/tokenize/submit">Tokenize as Fractional NFT</Link>
      </Button>
    </div>
  </div>
);

export default FractionalNFTPage;
