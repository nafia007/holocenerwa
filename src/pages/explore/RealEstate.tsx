
import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PiggyBank, Building, Globe, TrendingUp } from "lucide-react";

const RealEstateExplore = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Real Estate Tokenization</h1>
          <p className="text-xl text-emerald-100 mb-4">
            Fractional ownership in premium properties globally
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Real Estate Investment Reimagined</h2>
            <p className="text-gray-300 mb-8">
              Our tokenized real estate offerings provide access to premium property investments with lower barriers to entry, enhanced liquidity, and global market access. Invest in fractions of high-quality properties across residential, commercial, and hospitality sectors.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center bg-gray-700 p-6 rounded-md text-center">
                <div className="bg-emerald-900 p-4 rounded-full mb-4">
                  <PiggyBank size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Lower Minimum Investment</h3>
                <p className="text-gray-300">
                  Enter premium real estate markets with significantly lower capital requirements through fractional ownership.
                </p>
              </div>
              
              <div className="flex flex-col items-center bg-gray-700 p-6 rounded-md text-center">
                <div className="bg-emerald-900 p-4 rounded-full mb-4">
                  <Building size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Institutional-Grade Assets</h3>
                <p className="text-gray-300">
                  Access professionally managed, high-quality properties across various sectors and locations.
                </p>
              </div>
              
              <div className="flex flex-col items-center bg-gray-700 p-6 rounded-md text-center">
                <div className="bg-emerald-900 p-4 rounded-full mb-4">
                  <Globe size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Global Diversification</h3>
                <p className="text-gray-300">
                  Build a globally diversified real estate portfolio without geographic limitations.
                </p>
              </div>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-6">Featured Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                name: "Skyline Tower",
                location: "Manhattan, New York",
                type: "Commercial",
                price: "$250 per token",
                annualYield: "7.2%",
                funded: "86%",
                image: "bg-gray-600"
              },
              {
                name: "Azure Beachfront Villas",
                location: "Miami, Florida",
                type: "Residential",
                price: "$500 per token",
                annualYield: "8.5%",
                funded: "73%",
                image: "bg-gray-600"
              },
              {
                name: "Central Business Plaza",
                location: "London, UK",
                type: "Office",
                price: "$350 per token",
                annualYield: "6.8%",
                funded: "91%",
                image: "bg-gray-600"
              }
            ].map((property, index) => (
              <div key={index} className="bg-gray-800 rounded-lg overflow-hidden">
                <div className={`${property.image} h-48`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{property.name}</h3>
                    <Badge className="bg-emerald-700 text-white">{property.type}</Badge>
                  </div>
                  <p className="text-gray-300 mb-4">{property.location}</p>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-300">Price:</span>
                    <span className="font-semibold text-white">{property.price}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-300">Annual Yield:</span>
                    <span className="font-semibold text-emerald-400">{property.annualYield}</span>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Funding Progress</span>
                      <span>{property.funded}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full" 
                        style={{ width: property.funded }}
                      ></div>
                    </div>
                  </div>
                  <Button className="w-full bg-emerald-700 hover:bg-emerald-800">View Property</Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Browse Properties",
                  description: "Explore our curated selection of premium tokenized real estate assets."
                },
                {
                  step: "2",
                  title: "Select Investment",
                  description: "Choose properties and determine your preferred investment amount."
                },
                {
                  step: "3",
                  title: "Purchase Tokens",
                  description: "Complete KYC and purchase property tokens securely through our platform."
                },
                {
                  step: "4",
                  title: "Manage Portfolio",
                  description: "Track performance and receive rental income or capital appreciation."
                }
              ].map((step, index) => (
                <div key={index} className="bg-gray-700 p-6 rounded-md relative">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 mt-2">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to Invest in Real Estate?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Start building your global real estate portfolio with as little as $50. Our platform provides secure, transparent, and compliant property investments.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-emerald-700 hover:bg-emerald-800">Browse All Properties</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealEstateExplore;
