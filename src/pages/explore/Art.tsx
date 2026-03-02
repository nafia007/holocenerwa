
import React from "react";
import { Button } from "@/components/ui/button";

const ArtExplore = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Art Investment</h1>
          <p className="text-xl text-purple-100 mb-4">
            Digital shares in valuable art collections and pieces
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Art Investment Reimagined</h2>
            <p className="text-gray-300 mb-8">
              Our platform democratizes fine art investment through tokenization, allowing investors to own fractions of museum-quality artworks. Gain exposure to an asset class historically reserved for the ultra-wealthy.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Contemporary Masters</h3>
                <img 
                  src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop" 
                  alt="Contemporary Art" 
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <p className="text-gray-300 mb-4">
                  Access fractionalized ownership in works by leading contemporary artists with established market value and growth potential.
                </p>
                <Button className="w-full bg-purple-700 hover:bg-purple-800">Explore Contemporary Art</Button>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md">
                <h3 className="text-xl font-semibold mb-3">Modern Classics</h3>
                <img 
                  src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop" 
                  alt="Modern Art" 
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <p className="text-gray-300 mb-4">
                  Invest in tokenized art from established 20th century masters with proven historical significance and appreciation.
                </p>
                <Button className="w-full bg-purple-700 hover:bg-purple-800">View Modern Art Collection</Button>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Featured Art Investments</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  image: "https://images.unsplash.com/photo-1594736797933-d0d2d0579709?w=400&h=200&fit=crop",
                  title: "Chromatic Series #1"
                },
                {
                  image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
                  title: "Chromatic Series #2"
                },
                {
                  image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop",
                  title: "Chromatic Series #3"
                }
              ].map((item, index) => (
                <div key={index} className="bg-gray-700 p-6 rounded-md">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-300 mb-2">Artist: Alexandra Reeves</p>
                  <p className="text-gray-300 mb-4">Medium: Mixed media on canvas, 2023</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-purple-400 font-semibold">$120,000 Total Value</span>
                    <span className="bg-purple-900 text-purple-100 text-sm py-1 px-3 rounded-full">
                      {50 + (index + 1) * 10}% Tokenized
                    </span>
                  </div>
                  <Button className="w-full bg-purple-700 hover:bg-purple-800">View Details</Button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Benefits of Art Tokenization</h3>
              <ul className="space-y-3">
                {[
                  "Access to museum-quality art with minimal capital",
                  "Professional curation and authenticity verification",
                  "Enhanced liquidity compared to traditional art investment",
                  "Transparent pricing and ownership records",
                  "Diversification across multiple artists and styles"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">How It Works</h3>
              <ol className="space-y-4">
                {[
                  "Our team acquires and authenticates significant artworks",
                  "Legal structure created for compliant fractional ownership",
                  "Artwork tokenized into digital shares on the blockchain",
                  "Investors purchase and trade art tokens on our platform",
                  "Potential returns from art appreciation and secondary sales"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-purple-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Start Your Art Investment Journey</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join thousands of investors building diversified art portfolios through our secure tokenization platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-purple-700 hover:bg-purple-800">Browse Art Collection</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Join Art Investment Webinar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtExplore;
