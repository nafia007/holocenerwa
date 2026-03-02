
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileCode } from "lucide-react";

const DeFiAssetPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-cyan-950 to-cyan-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-cyan-800/60 rounded-full p-3 mr-4">
          <FileCode size={32} className="text-cyan-400" />
        </div>
        <h1 className="text-3xl font-bold">DeFi / Structured Asset Contract</h1>
      </div>
      <p className="mb-4 text-lg text-cyan-100">
        Tokenize advanced assets—including DeFi pools, structured products, or multi-asset baskets—with robust, customizable contracts.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Who Should Use:</h2>
        <ul className="list-disc ml-6 space-y-1 text-cyan-200">
          <li>Create tokenized vaults, lending positions, or managed baskets</li>
          <li>Composability with DeFi protocols</li>
          <li>Custom logic for complex asset flows</li>
        </ul>
      </div>
      <p className="mb-8 text-cyan-200">
        We help design, audit, and deploy your custom contracts for next-generation assets or financial instruments.
      </p>
      <Button asChild className="bg-cyan-700 hover:bg-cyan-800 w-full">
        <Link to="/tokenize/submit">Request DeFi Asset Tokenization</Link>
      </Button>
    </div>
  </div>
);

export default DeFiAssetPage;
