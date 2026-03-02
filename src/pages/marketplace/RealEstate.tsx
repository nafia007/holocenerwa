
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const RealEstatePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Real Estate Investments</h1>
          <p className="text-xl text-emerald-100 mb-4">
            Fractional ownership in premium properties globally
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Tokenized Real Estate</h2>
              <p className="text-gray-300 mb-6">
                Real estate tokenization breaks down property investments into digital tokens, removing traditional barriers to entry and enabling fractional ownership of prime real estate across the globe.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Advantages</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Lower entry barriers to premium properties</li>
                    <li>Instant liquidity compared to traditional real estate</li>
                    <li>Reduced transaction and maintenance costs</li>
                    <li>Automated dividend distribution from rental income</li>
                    <li>Global portfolio diversification</li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Our Approach</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Legal structuring for property ownership rights</li>
                    <li>Professional property management services</li>
                    <li>Regular property audits and evaluations</li>
                    <li>Insurance and security measures</li>
                    <li>Transparent reporting on all property activities</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Featured Properties</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Manhattan Luxury Apartment",
                    location: "New York, USA",
                    description: "High-yield apartment in prime Manhattan location",
                    price: "$10M",
                    tokens: "100,000",
                    yield: "5.2% annual",
                    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Commercial Office Space",
                    location: "London, UK",
                    description: "Grade A office building in central financial district",
                    price: "$25M",
                    tokens: "250,000",
                    yield: "6.5% annual",
                    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Resort Villa Collection",
                    location: "Bali, Indonesia",
                    description: "Portfolio of luxury vacation rental villas",
                    price: "$5M",
                    tokens: "50,000",
                    yield: "8.3% annual",
                    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&h=150&fit=crop"
                  },
                  {
                    title: "Multifamily Residence",
                    location: "Berlin, Germany",
                    description: "Modern apartment complex in up-and-coming neighborhood",
                    price: "$15M",
                    tokens: "150,000",
                    yield: "5.8% annual",
                    image: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=300&h=150&fit=crop"
                  }
                ].map((property, index) => (
                  <div key={index} className="bg-gray-700 p-5 rounded-md">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                    <h3 className="text-xl font-semibold mb-1">{property.title}</h3>
                    <p className="text-emerald-400 text-sm mb-3">{property.location}</p>
                    <p className="text-gray-300 mb-4">{property.description}</p>
                    <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                      <div>
                        <p className="text-gray-400">Price</p>
                        <p className="font-medium">{property.price}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Tokens</p>
                        <p className="font-medium">{property.tokens}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Yield</p>
                        <p className="font-medium">{property.yield}</p>
                      </div>
                    </div>
                    <Button className="w-full">View Property</Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg sticky top-20">
              <h3 className="text-xl font-semibold mb-4">Become a Property Investor</h3>
              <p className="text-gray-300 mb-6">
                Start building your global real estate portfolio with as little as $1,000.
              </p>
              <Button className="w-full mb-3">Invest Now</Button>
              <Button variant="outline" className="w-full">
                View Property Map
              </Button>
              
              <div className="mt-8 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-3">Related Categories</h4>
                <div className="space-y-2">
                  <Link to="/marketplace/film-ip" className="block text-blue-400 hover:text-blue-300">Film IP</Link>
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

export default RealEstatePage;
