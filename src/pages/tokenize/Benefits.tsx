
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, PiggyBank, TrendingUp, Lock, Users, Globe } from "lucide-react";

const BenefitsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 to-teal-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Benefits of Tokenization</h1>
          <p className="text-xl text-teal-100 mb-4">
            Discover how tokenization unlocks value in your assets
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Transforming Asset Ownership</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Tokenization revolutionizes how we own, trade, and manage valuable assets by creating digital tokens that represent ownership in real-world assets. This technology opens new possibilities for both asset owners and investors.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-700 p-6 rounded-md text-center">
                <div className="inline-flex items-center justify-center p-3 bg-teal-900 rounded-full mb-4">
                  <PiggyBank className="h-8 w-8 text-teal-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Lower Investment Barriers</h3>
                <p className="text-gray-300">
                  Fractional ownership allows investors to participate with smaller amounts of capital, democratizing access to premium assets.
                </p>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md text-center">
                <div className="inline-flex items-center justify-center p-3 bg-teal-900 rounded-full mb-4">
                  <TrendingUp className="h-8 w-8 text-teal-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Enhanced Liquidity</h3>
                <p className="text-gray-300">
                  Digital tokens can be traded more easily than traditional assets, creating greater market liquidity and flexibility.
                </p>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md text-center">
                <div className="inline-flex items-center justify-center p-3 bg-teal-900 rounded-full mb-4">
                  <Lock className="h-8 w-8 text-teal-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Increased Transparency</h3>
                <p className="text-gray-300">
                  Blockchain technology provides immutable records of ownership, transactions, and asset performance.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div className="bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">For Asset Owners</h2>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Access to Capital</h3>
                    <p className="text-gray-300">
                      Unlock the value in your assets without selling them entirely. Tokenization allows you to raise capital by selling fractional ownership while maintaining control.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Broader Investor Base</h3>
                    <p className="text-gray-300">
                      Reach a global audience of investors interested in your asset class, expanding beyond traditional financing sources and local markets.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Streamlined Management</h3>
                    <p className="text-gray-300">
                      Automate dividend distributions, governance, and investor communications through smart contracts, reducing administrative overhead.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Value Enhancement</h3>
                    <p className="text-gray-300">
                      Tokenized assets often command premium valuations due to increased liquidity, transparency, and broader market access.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button className="flex items-center bg-teal-700 hover:bg-teal-800">
                  Submit Your Asset <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">For Investors</h2>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Portfolio Diversification</h3>
                    <p className="text-gray-300">
                      Gain exposure to asset classes previously inaccessible to most investors, creating more diversified investment portfolios.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Lower Minimum Investments</h3>
                    <p className="text-gray-300">
                      Invest in high-value assets with much smaller amounts than traditionally required, opening access to premium investment opportunities.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Greater Liquidity</h3>
                    <p className="text-gray-300">
                      Trade your asset tokens more easily than traditional investments, with fewer intermediaries and lower transaction costs.
                    </p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center mr-4">
                    <span className="text-teal-400 font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Transparent Performance</h3>
                    <p className="text-gray-300">
                      Benefit from increased transparency in asset performance, ownership history, and dividend distributions.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button className="flex items-center bg-teal-700 hover:bg-teal-800">
                  Browse Investment Opportunities <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Global Impact of Tokenization</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Globe className="h-7 w-7 text-teal-500 mr-3" />
                  <h3 className="text-xl font-semibold">Expanding Global Access</h3>
                </div>
                <p className="text-gray-300 mb-6">
                  Tokenization removes geographical barriers to investment, allowing assets in any location to be accessible to investors worldwide. This global accessibility creates more efficient markets and better price discovery.
                </p>
                <div className="bg-gray-700 p-4 rounded-md">
                  <h4 className="font-medium mb-3">Tokenization enables:</h4>
                  <ul className="space-y-2">
                    {[
                      "24/7 global trading across time zones",
                      "Access to emerging market opportunities",
                      "International portfolio diversification",
                      "Reduction in cross-border transaction costs"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-teal-500 mr-2">•</span>
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div>
                <div className="flex items-center mb-4">
                  <Users className="h-7 w-7 text-teal-500 mr-3" />
                  <h3 className="text-xl font-semibold">Democratizing Finance</h3>
                </div>
                <p className="text-gray-300 mb-6">
                  By lowering investment minimums and increasing access, tokenization is democratizing finance and creating more inclusive investment opportunities for people who have historically been excluded from certain markets.
                </p>
                <div className="bg-gray-700 p-4 rounded-md">
                  <h4 className="font-medium mb-3">Benefits include:</h4>
                  <ul className="space-y-2">
                    {[
                      "Reduction in wealth inequality through broader access",
                      "Creation of new asset classes and investment strategies",
                      "More efficient capital allocation across markets",
                      "Increased financial inclusion and literacy"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-teal-500 mr-2">•</span>
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to Explore Tokenization?</h3>
            <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
              Whether you're an asset owner looking to unlock value or an investor seeking new opportunities, our platform provides the tools, expertise, and marketplace to participate in the tokenized asset revolution.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-teal-700 hover:bg-teal-800">Learn About Our Process</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsPage;
