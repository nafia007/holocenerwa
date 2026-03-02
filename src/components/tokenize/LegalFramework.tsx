
import React from 'react';
import { FileText, Scale, Globe, Shield } from "lucide-react";

const LegalFramework = () => {
  return (
    <div className="py-12 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4 text-white text-center">Legal Framework</h2>
        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">
          Our comprehensive legal framework ensures that tokenized assets comply with securities regulations 
          across multiple jurisdictions, protecting both issuers and investors.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center mb-4">
              <FileText className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-white">Legal Documentation</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                <span>Securities compliance documentation</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                <span>Private placement memorandum (PPM)</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                <span>Subscription agreements</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">4</span>
                <span>Token purchase agreements</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">5</span>
                <span>Operating agreements for SPVs</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center mb-4">
              <Scale className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-white">Regulatory Compliance</h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                <span>KYC/AML verification processes</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                <span>Accredited investor verification</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                <span>Digital securities offering compliance</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">4</span>
                <span>Jurisdiction-specific exemptions</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 rounded-full bg-indigo-900 text-white flex items-center justify-center text-xs mr-2 mt-0.5">5</span>
                <span>Regulatory reporting capabilities</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center mb-4">
              <Globe className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-white">Global Compliance</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Our platform supports regulatory compliance across multiple jurisdictions, including:
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>United States (Reg D, Reg S, Reg A+)</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>European Union (MiFID II, CSDR)</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>United Kingdom (FCA regulations)</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Singapore (MAS guidelines)</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Switzerland (FINMA regulations)</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center mb-4">
              <Shield className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-white">Investor Protection</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Our legal framework includes multiple layers of investor protection:
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Transparent disclosure requirements</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Escrow mechanisms for capital</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Independent custodian services</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Governance rights enforcement</span>
              </li>
              <li className="flex items-center">
                <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2"></span>
                <span>Dispute resolution mechanisms</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-white text-lg font-medium mb-4">Need specialized legal guidance?</p>
          <p className="text-gray-300 mb-6">
            Our team includes securities attorneys specializing in digital asset offerings 
            who can provide customized legal support for your specific needs.
          </p>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium transition-colors">
            Schedule Legal Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalFramework;
