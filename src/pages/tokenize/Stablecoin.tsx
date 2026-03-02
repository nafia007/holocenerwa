import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { DollarSign } from "lucide-react";

const StablecoinPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-emerald-950 to-emerald-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-emerald-800/60 rounded-full p-3 mr-4">
          <DollarSign size={32} className="text-emerald-400" />
        </div>
        <h1 className="text-3xl font-bold">Stablecoin Contract</h1>
      </div>
      <p className="mb-4 text-lg text-emerald-100">
        Launch a price-stable digital currency backed by fiat, commodities, or algorithms. 
        Stablecoins provide a bridge between traditional finance and blockchain technology.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Ideal For:</h2>
        <ul className="list-disc ml-6 space-y-1 text-emerald-200">
          <li>Asset-backed stablecoins (USD, EUR, gold-pegged)</li>
          <li>Payment systems and remittance solutions</li>
          <li>Collateralized or algorithmic stability mechanisms</li>
          <li>Treasury management and corporate payments</li>
        </ul>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Key Features:</h2>
        <ul className="list-disc ml-6 space-y-1 text-emerald-200">
          <li>Price stability mechanisms and collateral management</li>
          <li>Regulatory compliance and reserve auditing</li>
          <li>Minting and burning controls with multi-sig security</li>
          <li>Integration with DeFi protocols and exchanges</li>
        </ul>
      </div>
      <Button asChild className="bg-emerald-700 hover:bg-emerald-800 w-full">
        <Link to="/tokenize/submit">Launch Stablecoin</Link>
      </Button>
    </div>
  </div>
);

export default StablecoinPage;
