
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CommoditiesPage = () => {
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Commodity Tokenization</h2>
              <p className="text-gray-300 mb-6">
                Tokenized commodities represent digital ownership of physical assets like precious metals, agricultural products, and natural resources, offering investors a new way to gain exposure to these markets without the complexities of physical storage and handling.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Advantages</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Fractional ownership of physical commodities</li>
                    <li>Reduced storage and security costs</li>
                    <li>Simplified trading and settlement</li>
                    <li>Portfolio hedging against inflation</li>
                    <li>Independent asset verification</li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Our Security Measures</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Third-party custody of physical assets</li>
                    <li>Regular audits by trusted partners</li>
                    <li>Insurance coverage for all holdings</li>
                    <li>Secure vaulting in multiple jurisdictions</li>
                    <li>Blockchain verification of ownership</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Available Commodity Tokens</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Gold Reserve",
                    description: "Physical gold backed tokens stored in secure vaults",
                    amount: "500 kg",
                    tokens: "50,000",
                    price: "$32.5M"
                  },
                  {
                    title: "Silver Portfolio",
                    description: "Investment-grade silver with allocated storage",
                    amount: "10,000 kg",
                    tokens: "100,000",
                    price: "$8.2M"
                  },
                  {
                    title: "Agricultural Land",
                    description: "Productive farmland with annual yield distribution",
                    amount: "2,500 acres",
                    tokens: "25,000",
                    price: "$15M"
                  },
                  {
                    title: "Rare Earth Metals",
                    description: "Strategic metals essential for technology manufacturing",
                    amount: "Diversified",
                    tokens: "30,000",
                    price: "$7.5M"
                  }
                ].map((commodity, index) => (
                  <div key={index} className="bg-gray-700 p-5 rounded-md">
                    <h3 className="text-xl font-semibold mb-2">{commodity.title}</h3>
                    <p className="text-gray-300 mb-4">{commodity.description}</p>
                    <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Amount</p>
                        <p className="font-medium">{commodity.amount}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Tokens</p>
                        <p className="font-medium">{commodity.tokens}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Value</p>
                        <p className="font-medium">{commodity.price}</p>
                      </div>
                    </div>
                    <Button className="w-full bg-amber-600 hover:bg-amber-700">
                      <Link to={`/asset/${commodity.title.toLowerCase().replace(/\s+/g, '-')}`}>View Details</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg sticky top-20">
              <h3 className="text-xl font-semibold mb-4">Commodity Investment</h3>
              <p className="text-gray-300 mb-6">
                Add physical assets to your portfolio through our tokenized commodity offerings.
              </p>
              <Button className="w-full bg-amber-600 hover:bg-amber-700 mb-3">Start Investing</Button>
              <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-700">
                Market Analysis
              </Button>
              
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-2">Market Highlights</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Gold</span>
                    <span className="text-green-400">+2.3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Silver</span>
                    <span className="text-green-400">+1.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Agricultural</span>
                    <span className="text-red-400">-0.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rare Metals</span>
                    <span className="text-green-400">+4.2%</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-3">Related Categories</h4>
                <div className="space-y-2">
                  <Link to="/marketplace/film-ip" className="block text-blue-400 hover:text-blue-300">Film IP</Link>
                  <Link to="/marketplace/real-estate" className="block text-blue-400 hover:text-blue-300">Real Estate</Link>
                  <Link to="/marketplace/art" className="block text-blue-400 hover:text-blue-300">Art</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommoditiesPage;
