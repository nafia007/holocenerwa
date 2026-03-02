import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const ERC3643Page = () => (
  <div className="min-h-screen bg-gradient-to-b from-indigo-950 to-indigo-900 flex items-center justify-center px-4 py-12">
    <div className="w-full max-w-2xl mx-auto bg-gray-900 shadow-xl rounded-lg p-8 text-white animate-fade-in">
      <div className="flex items-center mb-6">
        <div className="bg-indigo-800/60 rounded-full p-3 mr-4">
          <ShieldCheck size={32} className="text-indigo-400" />
        </div>
        <h1 className="text-3xl font-bold">ERC-3643 (T-REX) Security Token</h1>
      </div>
      <p className="mb-4 text-lg text-indigo-100">
        Issue compliant security tokens with built-in regulatory controls. 
        The T-REX standard provides comprehensive identity verification and transfer restrictions for regulated securities.
      </p>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Perfect For:</h2>
        <ul className="list-disc ml-6 space-y-1 text-indigo-200">
          <li>Regulated securities and equity tokens</li>
          <li>Compliant debt instruments and bonds</li>
          <li>Real estate investment tokens (REITs)</li>
          <li>Institutional-grade asset tokenization</li>
        </ul>
      </div>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Compliance Features:</h2>
        <ul className="list-disc ml-6 space-y-1 text-indigo-200">
          <li>On-chain identity verification (KYC/AML)</li>
          <li>Transfer restrictions and whitelisting</li>
          <li>Investor eligibility rules and caps</li>
          <li>Regulatory reporting and audit trails</li>
        </ul>
      </div>
      <Button asChild className="bg-indigo-700 hover:bg-indigo-800 w-full">
        <Link to="/tokenize/submit">Issue Security Token</Link>
      </Button>
    </div>
  </div>
);

export default ERC3643Page;
