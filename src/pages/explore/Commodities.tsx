
import React from "react";
import { Button } from "@/components/ui/button";
import { Coins, TrendingUp, Shield, Percent } from "lucide-react";

const CommoditiesExplore = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Tokenized Commodities</h1>
          <p className="text-xl text-amber-100 mb-4">
            Tokenized exposure to precious metals and resources
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <h2 className="text-2xl font-bold mb-4">Access Physical Commodities Through Tokenization</h2>
                <p className="text-gray-300 mb-6">
                  Our tokenized commodities platform provides direct exposure to physical assets like precious metals, agricultural products, and energy resources without the challenges of traditional commodity investment.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start">
                    <div className="bg-amber-800 p-2 rounded-md mr-3">
                      <Coins className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-medium">Fractional Ownership</h4>
                      <p className="text-sm text-gray-400">Invest with lower capital requirements</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-800 p-2 rounded-md mr-3">
                      <TrendingUp className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-medium">Enhanced Liquidity</h4>
                      <p className="text-sm text-gray-400">Trade tokens 24/7 on our platform</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-800 p-2 rounded-md mr-3">
                      <Shield className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-medium">Secure Storage</h4>
                      <p className="text-sm text-gray-400">Assets held in insured facilities</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-amber-800 p-2 rounded-md mr-3">
                      <Percent className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-medium">Lower Fees</h4>
                      <p className="text-sm text-gray-400">Reduced overhead vs traditional markets</p>
                    </div>
                  </div>
                </div>
                <Button className="bg-amber-600 hover:bg-amber-700">Explore All Commodities</Button>
              </div>
              <div className="md:w-1/2 bg-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Featured Commodities</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "Gold Reserve",
                      description: "99.99% pure gold stored in secure vaults",
                      price: "$62.45 per token",
                      change: "+2.3%"
                    },
                    {
                      name: "Silver Standard",
                      description: "Investment-grade silver bullion",
                      price: "$21.80 per token",
                      change: "+1.7%"
                    },
                    {
                      name: "Agricultural Basket",
                      description: "Diversified agricultural commodities index",
                      price: "$42.15 per token",
                      change: "+0.8%"
                    }
                  ].map((commodity, index) => (
                    <div key={index} className="flex justify-between bg-gray-800 p-4 rounded-md">
                      <div>
                        <h4 className="font-semibold">{commodity.name}</h4>
                        <p className="text-sm text-gray-400">{commodity.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{commodity.price}</div>
                        <div className="text-sm text-green-400">{commodity.change}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700 w-full">
                    View All Commodities
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Precious Metals</h3>
              <div className="bg-gray-700 h-40 rounded-md mb-4"></div>
              <p className="text-gray-300 mb-4">
                Our tokenized precious metals are backed by physical gold, silver, platinum and palladium stored in secure, insured vaults with regular audits.
              </p>
              <Button className="w-full bg-amber-600 hover:bg-amber-700">Explore Precious Metals</Button>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Energy Resources</h3>
              <div className="bg-gray-700 h-40 rounded-md mb-4"></div>
              <p className="text-gray-300 mb-4">
                Gain exposure to oil, natural gas, and renewable energy through tokenized commodity pools with transparent pricing and ownership.
              </p>
              <Button className="w-full bg-amber-600 hover:bg-amber-700">View Energy Tokens</Button>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Agricultural Products</h3>
              <div className="bg-gray-700 h-40 rounded-md mb-4"></div>
              <p className="text-gray-300 mb-4">
                Invest in tokenized agricultural commodities including grains, softs, and livestock with fractional ownership and enhanced liquidity.
              </p>
              <Button className="w-full bg-amber-600 hover:bg-amber-700">Agricultural Offerings</Button>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">How to Invest in Tokenized Commodities</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "Research",
                  description: "Explore our available commodity tokens and their underlying assets"
                },
                {
                  step: "Select",
                  description: "Choose commodities that fit your investment strategy and goals"
                },
                {
                  step: "Purchase",
                  description: "Buy commodity tokens directly through our secure platform"
                },
                {
                  step: "Manage",
                  description: "Track performance and trade or hold based on market conditions"
                }
              ].map((step, index) => (
                <div key={index} className="bg-gray-700 p-6 rounded-md text-center">
                  <div className="w-12 h-12 bg-amber-800 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{step.step}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to Diversify with Commodities?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Add stable, inflation-resistant assets to your portfolio through our tokenized commodity platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-amber-600 hover:bg-amber-700">Start Investing Now</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Download Commodity Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommoditiesExplore;
