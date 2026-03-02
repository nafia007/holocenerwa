
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ArtPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Tokenized Art Collection</h1>
          <p className="text-xl text-purple-100 mb-4">
            Digital shares in valuable art collections and pieces
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Art as an Investment</h2>
              <p className="text-gray-300 mb-6">
                Fine art has historically been among the most valuable alternative investments, outperforming many traditional asset classes. Through tokenization, we're making this exclusive market accessible to more investors.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Fractional ownership of museum-grade art</li>
                    <li>Portfolio diversification with cultural assets</li>
                    <li>Potential for appreciation over time</li>
                    <li>No storage or insurance costs for investors</li>
                    <li>Transparent provenance tracking</li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Our Curation Process</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Expert authentication and valuation</li>
                    <li>Partnerships with galleries and artists</li>
                    <li>Insurance and climate-controlled storage</li>
                    <li>Regular exhibition opportunities</li>
                    <li>Digital certificates of ownership</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Featured Art Investments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Contemporary Collection",
                    artist: "Various Established Artists",
                    description: "Portfolio of works from leading contemporary artists",
                    value: "$2.5M",
                    tokens: "25,000",
                    appreciation: "12% avg. annual (5yr)"
                  },
                  {
                    title: "Emerging Artist Series",
                    artist: "Selected Rising Talents",
                    description: "Curated works from tomorrow's art stars",
                    value: "$850K",
                    tokens: "8,500",
                    appreciation: "18% avg. annual (3yr)"
                  },
                  {
                    title: "Modern Masters",
                    artist: "Mid-Century Renowned Artists",
                    description: "Collection of significant modern art pieces",
                    value: "$5M",
                    tokens: "50,000",
                    appreciation: "9% avg. annual (10yr)"
                  },
                  {
                    title: "Digital Art Collection",
                    artist: "Pioneering Digital Artists",
                    description: "Premium NFTs and digital art masterpieces",
                    value: "$1.2M",
                    tokens: "12,000",
                    appreciation: "25% avg. annual (2yr)"
                  }
                ].map((art, index) => (
                  <div key={index} className="bg-gray-700 p-5 rounded-md">
                    <h3 className="text-xl font-semibold mb-1">{art.title}</h3>
                    <p className="text-purple-400 text-sm mb-3">{art.artist}</p>
                    <p className="text-gray-300 mb-4">{art.description}</p>
                    <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Value</p>
                        <p className="font-medium">{art.value}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Tokens</p>
                        <p className="font-medium">{art.tokens}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Growth</p>
                        <p className="font-medium">{art.appreciation}</p>
                      </div>
                    </div>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">View Collection</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg sticky top-20">
              <h3 className="text-xl font-semibold mb-4">Invest in Fine Art</h3>
              <p className="text-gray-300 mb-6">
                Join our community of art investors and start building your tokenized art portfolio.
              </p>
              <Button className="w-full bg-purple-600 hover:bg-purple-700 mb-3">Browse Art Tokens</Button>
              <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-700">
                Art Investment Guide
              </Button>
              
              <div className="mt-8 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-3">Related Categories</h4>
                <div className="space-y-2">
                  <Link to="/marketplace/film-ip" className="block text-blue-400 hover:text-blue-300">Film IP</Link>
                  <Link to="/marketplace/real-estate" className="block text-blue-400 hover:text-blue-300">Real Estate</Link>
                  <Link to="/marketplace/commodities" className="block text-blue-400 hover:text-blue-300">Commodities</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtPage;
