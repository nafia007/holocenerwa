
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

const RealEstateContractPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-green-950 to-green-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-green-800/60 rounded-full p-3 mr-4">
          <FileText size={32} className="text-green-400" />
        </div>
        <h1 className="text-3xl font-bold">Real Estate Tokens & Contracts</h1>
      </div>
      <p className="mb-4 text-lg text-green-100">
        Specialized smart contracts for tokenizing real property—enabling compliant, secure, and liquid real estate offerings on-chain.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">What We Offer:</h2>
        <ul className="list-disc ml-6 space-y-1 text-green-200">
          <li>Structure compliant and secure real estate tokens</li>
          <li>Facilitate fractional ownership and transparent governance</li>
          <li>End-to-end process: legal, technical, and launch support</li>
        </ul>
      </div>
      <p className="mb-8 text-green-200">
        Explore seamless property tokenization, with guidance from industry experts.
      </p>
      <Button asChild className="bg-green-700 hover:bg-green-800 w-full">
        <Link to="/tokenize/submit">Start Real Estate Tokenization</Link>
      </Button>
    </div>
  </div>
);

export default RealEstateContractPage;
