
import React from "react";
import { Button } from "@/components/ui/button";

const FilmIPExplore = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Film IP Investments</h1>
          <p className="text-xl text-blue-100 mb-4">
            Invest in intellectual property rights for films and media
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Film IP Investment Opportunities</h2>
            <p className="text-gray-300 mb-8">
              Gain exposure to the entertainment industry through fractional ownership in film intellectual property rights. Our platform offers a unique opportunity to invest in various film IP assets including scripts, characters, franchises, and distribution rights.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Script Rights</h3>
                <p className="text-gray-300 mb-4">
                  Invest in promising scripts from established and emerging screenwriters, with potential for film or series development.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Browse Script Opportunities</Button>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Character IP</h3>
                <p className="text-gray-300 mb-4">
                  Own a stake in established character intellectual property with merchandising, licensing, and franchise potential.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Explore Character IP</Button>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Distribution Rights</h3>
                <p className="text-gray-300 mb-4">
                  Participate in distribution revenue streams across various channels and territories for completed films.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View Distribution Opportunities</Button>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Franchise Development</h3>
                <p className="text-gray-300 mb-4">
                  Invest in early-stage franchise development with potential for multi-platform expansion and long-term growth.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Discover Franchises</Button>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center mb-10">
            <h3 className="text-xl font-semibold mb-4">Why Invest in Film IP?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Film IP investments offer unique diversification opportunities with revenue potential from multiple sources including production, distribution, merchandising, and licensing across global markets.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700">View Investment Guide</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Schedule Consultation
              </Button>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Featured Film IP Opportunities</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-700 p-6 rounded-md">
                <img 
                  src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=200&fit=crop" 
                  alt="Quantum Horizon" 
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Quantum Horizon</h3>
                <p className="text-gray-300 mb-3">
                  Sci-fi anthology series with established writer/director attachment and streaming platform interest.
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-blue-400 font-semibold">$2.5M Total Value</span>
                  <span className="bg-blue-900 text-blue-100 text-sm py-1 px-3 rounded-full">65% Funded</span>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View Details</Button>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md">
                <img 
                  src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=200&fit=crop" 
                  alt="Emerald Dynasty" 
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Emerald Dynasty</h3>
                <p className="text-gray-300 mb-3">
                  Historical drama IP package with award-winning screenplay and international co-production partners.
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-blue-400 font-semibold">$4.8M Total Value</span>
                  <span className="bg-blue-900 text-blue-100 text-sm py-1 px-3 rounded-full">42% Funded</span>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View Details</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilmIPExplore;
