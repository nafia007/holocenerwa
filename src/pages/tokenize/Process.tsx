
import React from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import TokenizationStandards from "@/components/tokenize/TokenizationStandards";
import TokenizationFAQ from "@/components/tokenize/TokenizationFAQ";
import LegalFramework from "@/components/tokenize/LegalFramework";

const ProcessPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">How It Works</h1>
          <p className="text-xl text-indigo-100 mb-4">
            Learn about our tokenization process and standards
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">The Tokenization Process</h2>
            <p className="text-gray-300 mb-8">
              Our step-by-step approach transforms illiquid assets into tradable digital tokens, creating new opportunities for investors and asset owners alike. Each step is designed to ensure compliance, transparency, and security.
            </p>
            
            <div className="relative">
              <div className="absolute left-9 top-0 h-full w-0.5 bg-blue-600"></div>
              
              <div className="space-y-12">
                <div className="relative flex">
                  <div className="absolute left-8 -translate-x-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">1</div>
                  <div className="ml-16">
                    <h3 className="text-xl font-semibold mb-3">Asset Evaluation</h3>
                    <p className="text-gray-300 mb-4">
                      We begin by thoroughly evaluating your asset to determine its suitability for tokenization. Our experts assess value, market potential, and legal standing.
                    </p>
                    <div className="bg-gray-700 p-5 rounded-md">
                      <h4 className="font-medium mb-3">This stage includes:</h4>
                      <ul className="space-y-2">
                        {[
                          "Comprehensive asset valuation",
                          "Market analysis and demand assessment",
                          "Legal and regulatory review",
                          "Ownership verification and due diligence",
                          "Tokenization feasibility study"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="relative flex">
                  <div className="absolute left-8 -translate-x-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">2</div>
                  <div className="ml-16">
                    <h3 className="text-xl font-semibold mb-3">Legal Structure</h3>
                    <p className="text-gray-300 mb-4">
                      We establish the appropriate legal framework to protect both asset owners and investors, ensuring compliance with relevant regulations.
                    </p>
                    <div className="bg-gray-700 p-5 rounded-md">
                      <h4 className="font-medium mb-3">This stage includes:</h4>
                      <ul className="space-y-2">
                        {[
                          "Creation of Special Purpose Vehicle (SPV)",
                          "Development of token offering documentation",
                          "Compliance with securities regulations",
                          "Investor rights and protections",
                          "Corporate governance structure"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="relative flex">
                  <div className="absolute left-8 -translate-x-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">3</div>
                  <div className="ml-16">
                    <h3 className="text-xl font-semibold mb-3">Technical Implementation</h3>
                    <p className="text-gray-300 mb-4">
                      Our blockchain engineers create secure, compliant tokens that represent ownership in your asset, built on established protocols.
                    </p>
                    <div className="bg-gray-700 p-5 rounded-md">
                      <h4 className="font-medium mb-3">This stage includes:</h4>
                      <ul className="space-y-2">
                        {[
                          "Smart contract development and auditing",
                          "Token issuance on appropriate blockchain",
                          "Security and vulnerability testing",
                          "Integration with custody solutions",
                          "Trading platform compatibility"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="relative flex">
                  <div className="absolute left-8 -translate-x-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">4</div>
                  <div className="ml-16">
                    <h3 className="text-xl font-semibold mb-3">Offering & Distribution</h3>
                    <p className="text-gray-300 mb-4">
                      We handle the token offering process, connecting your asset with qualified investors through our platform.
                    </p>
                    <div className="bg-gray-700 p-5 rounded-md">
                      <h4 className="font-medium mb-3">This stage includes:</h4>
                      <ul className="space-y-2">
                        {[
                          "Marketing strategy development",
                          "Investor KYC/AML verification",
                          "Secure token distribution",
                          "Investment documentation and agreements",
                          "Custody and wallet solutions"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="relative flex">
                  <div className="absolute left-8 -translate-x-1/2 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">5</div>
                  <div className="ml-16">
                    <h3 className="text-xl font-semibold mb-3">Ongoing Management</h3>
                    <p className="text-gray-300 mb-4">
                      We provide continuous support for asset management, dividend distributions, and secondary market liquidity.
                    </p>
                    <div className="bg-gray-700 p-5 rounded-md">
                      <h4 className="font-medium mb-3">This stage includes:</h4>
                      <ul className="space-y-2">
                        {[
                          "Investor communications and reporting",
                          "Dividend and revenue distribution",
                          "Secondary market support",
                          "Regulatory compliance monitoring",
                          "Asset performance tracking"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* New Standards Section */}
          <div className="mb-10">
            <TokenizationStandards />
          </div>
          
          {/* New Legal Framework Section */}
          <div className="mb-10">
            <LegalFramework />
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg flex-1">
              <h3 className="text-xl font-semibold mb-4">For Asset Owners</h3>
              <p className="text-gray-300 mb-6">
                Our tokenization process unlocks new value from your assets, providing access to capital without traditional financing constraints.
              </p>
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Submit Your Asset</Button>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg flex-1">
              <h3 className="text-xl font-semibold mb-4">For Investors</h3>
              <p className="text-gray-300 mb-6">
                Gain access to unique investment opportunities with lower barriers to entry and enhanced liquidity options.
              </p>
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Browse Opportunities</Button>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center mb-10">
            <h3 className="text-xl font-semibold mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Contact our team to discuss your tokenization needs or to learn more about our process and how it can benefit your specific situation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-indigo-600 hover:bg-indigo-700">Schedule a Consultation</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Download Process Guide
              </Button>
            </div>
          </div>
          
          {/* New FAQ Section */}
          <div>
            <TokenizationFAQ />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessPage;
