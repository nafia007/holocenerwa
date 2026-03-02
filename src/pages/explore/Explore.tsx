
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Film, Building2, PaintBucket, Coins } from "lucide-react";

const Explore = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Explore Investment Categories</h1>
          <p className="text-xl text-blue-100 mb-4">
            Discover diverse tokenized real-world assets across multiple categories
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <CategoryCard 
            title="Film IP"
            description="Invest in intellectual property rights for films and media projects with growth potential."
            icon={<Film className="h-10 w-10 text-blue-400" />}
            color="blue"
            link="/explore/film-ip"
          />
          
          <CategoryCard 
            title="Real Estate"
            description="Fractional ownership in premium properties globally with steady income potential."
            icon={<Building2 className="h-10 w-10 text-green-400" />}
            color="green" 
            link="/explore/real-estate"
          />
          
          <CategoryCard 
            title="Art"
            description="Digital shares in valuable art collections and pieces from emerging and established artists."
            icon={<PaintBucket className="h-10 w-10 text-purple-400" />}
            color="purple"
            link="/explore/art"
          />
          
          <CategoryCard 
            title="Commodities"
            description="Tokenized exposure to precious metals, agricultural products, and natural resources."
            icon={<Coins className="h-10 w-10 text-yellow-400" />}
            color="yellow"
            link="/explore/commodities"
          />
        </div>
        
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-gray-800/30 rounded-lg border border-gray-700 p-8">
            <h2 className="text-2xl font-bold mb-6">Why Explore Tokenized Assets?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureBox 
                title="Diversification" 
                text="Spread investment across multiple asset classes with lower minimum investments"
              />
              <FeatureBox 
                title="Liquidity" 
                text="Trade tokenized assets more easily than traditional alternatives"
              />
              <FeatureBox 
                title="Transparency" 
                text="Blockchain technology ensures transparent ownership and history"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CategoryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple" | "yellow";
  link: string;
}

const CategoryCard = ({ title, description, icon, color, link }: CategoryCardProps) => {
  const colorMap = {
    blue: "bg-blue-900/30 border-blue-700 hover:bg-blue-800/40",
    green: "bg-green-900/30 border-green-700 hover:bg-green-800/40",
    purple: "bg-purple-900/30 border-purple-700 hover:bg-purple-800/40",
    yellow: "bg-yellow-900/30 border-yellow-700 hover:bg-yellow-800/40",
  };
  
  return (
    <div className={`p-6 rounded-lg border ${colorMap[color]} transition-colors`}>
      <div className="flex items-center mb-4">
        {icon}
        <h3 className="text-2xl font-bold ml-4">{title}</h3>
      </div>
      <p className="text-gray-300 mb-6">{description}</p>
      <Button asChild className="w-full bg-gray-800 hover:bg-gray-700">
        <Link to={link} className="flex items-center justify-between">
          <span>Explore {title}</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
};

const FeatureBox = ({ title, text }: { title: string; text: string }) => {
  return (
    <div className="bg-gray-900/50 p-5 rounded-md">
      <h3 className="text-lg font-semibold mb-2 text-blue-400">{title}</h3>
      <p className="text-gray-300">{text}</p>
    </div>
  );
};

export default Explore;
