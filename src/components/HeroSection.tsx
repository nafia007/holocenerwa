import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import HeroBackground3D from "./HeroBackground3D";
const HeroSection = () => {
  return <div className="relative overflow-hidden">
      <div className="absolute inset-0">
        <HeroBackground3D />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background/60 z-10" />
      </div>
      
      <div className="relative container mx-auto px-4 py-32 sm:py-48 z-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Tokenize and Trade <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Real World Assets
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white mb-8">
            The cutting-edge platform for tokenizing high-value assets including film IP, real estate, 
            and more. Access unprecedented liquidity, transparency, and fractional ownership opportunities.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg">
              <Link to="/explore" className="flex items-center">
                Explore Marketplace <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link to="/tokenize">
                Tokenize Assets
              </Link>
            </Button>
          </div>
          
          <div className="mt-8 flex items-center">
            <div className="flex -space-x-2 mr-4">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="h-8 w-8 rounded-full border border-border bg-card" />
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </div>;
};
export default HeroSection;