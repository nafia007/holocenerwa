
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FilmIPPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Film IP Investments</h1>
          <p className="text-xl text-blue-100 mb-4">
            Invest in intellectual property rights for films and media
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Why Invest in Film IP?</h2>
              <p className="text-gray-300 mb-6">
                Film intellectual property represents a unique investment opportunity. These digital assets offer exposure to revenue streams from movies, TV shows, and other media content through tokenized ownership structures.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Access to previously illiquid entertainment assets</li>
                    <li>Potential for ongoing revenue from licensing</li>
                    <li>Portfolio diversification beyond traditional assets</li>
                    <li>Transparent rights management via blockchain</li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">How It Works</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>IP rights are tokenized into fractional shares</li>
                    <li>Smart contracts manage royalty distributions</li>
                    <li>Secondary market trading provides liquidity</li>
                    <li>Tokens represent legal ownership rights</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Featured Film IP Opportunities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Blockbuster Franchise",
                    description: "Tokenized revenue rights to a popular sci-fi franchise",
                    price: "$250,000",
                    tokens: "25,000",
                    returns: "8-12% projected annual",
                    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Independent Film Bundle",
                    description: "Portfolio of award-winning independent films",
                    price: "$75,000",
                    tokens: "7,500",
                    returns: "6-10% projected annual",
                    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Documentary Series",
                    description: "Streaming and distribution rights for documentary collection",
                    price: "$120,000",
                    tokens: "12,000",
                    returns: "7-11% projected annual",
                    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Animation Studio",
                    description: "Equity tokens in an established animation studio",
                    price: "$500,000",
                    tokens: "50,000",
                    returns: "10-15% projected annual",
                    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=150&fit=crop"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-700 p-5 rounded-md">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-300 mb-4">{item.description}</p>
                    <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Price</p>
                        <p className="font-medium">{item.price}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Tokens</p>
                        <p className="font-medium">{item.tokens}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Returns</p>
                        <p className="font-medium">{item.returns}</p>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">View Details</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg sticky top-20">
              <h3 className="text-xl font-semibold mb-4">Get Started Investing</h3>
              <p className="text-gray-300 mb-6">
                Ready to add Film IP to your investment portfolio? Our team will guide you through the process.
              </p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-3">Schedule Consultation</Button>
              <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-700">
                Download Investor Guide
              </Button>
              
              <div className="mt-8 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-3">Related Categories</h4>
                <div className="space-y-2">
                  <Link to="/marketplace/real-estate" className="block text-blue-400 hover:text-blue-300">Real Estate</Link>
                  <Link to="/marketplace/art" className="block text-blue-400 hover:text-blue-300">Art</Link>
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

export default FilmIPPage;
