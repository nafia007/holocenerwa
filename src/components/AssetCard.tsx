
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Eye, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import WishlistButton from "./marketplace/WishlistButton";

interface AssetCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  price: string;
  progress: number;
  roi?: string;
  risk?: 'Low' | 'Medium' | 'High';
  minInvestment?: string;
  onViewDetails?: () => void;
  onAddToComparison?: () => void;
  showComparison?: boolean;
}

const AssetCard = ({ 
  title, 
  description, 
  image, 
  tags, 
  price, 
  progress,
  roi = "12%",
  risk = "Medium",
  minInvestment = "10K USD",
  onViewDetails,
  onAddToComparison,
  showComparison = true
}: AssetCardProps) => {
  const assetId = title.toLowerCase().replace(/ /g, '-');

  return (
    <Card className="overflow-hidden bg-gray-800 border-gray-700 hover:border-blue-500 transition-all group">
      <div className="relative h-48 bg-gray-700">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs py-1 px-2 rounded">
          {price}
        </div>
        <div className="absolute top-2 left-2">
          <WishlistButton assetId={assetId} assetTitle={title} />
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
          {showComparison && onAddToComparison && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onAddToComparison}
              className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Add to comparison"
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded hover:bg-gray-600 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div>
            <span className="text-gray-400">ROI:</span>
            <div className="font-semibold text-green-400">{roi}</div>
          </div>
          <div>
            <span className="text-gray-400">Risk:</span>
            <div className={`font-semibold ${
              risk === 'Low' ? 'text-green-400' : 
              risk === 'Medium' ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {risk}
            </div>
          </div>
          <div>
            <span className="text-gray-400">Min:</span>
            <div className="font-semibold text-blue-400">{minInvestment}</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-2">
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Funding progress</span>
            <span className="text-blue-400">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-gray-700" />
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        {onViewDetails ? (
          <Button 
            onClick={onViewDetails}
            variant="outline" 
            className="flex-1 border-gray-700 hover:bg-gray-700"
          >
            <Eye className="mr-2 h-4 w-4" />
            View Details
          </Button>
        ) : (
          <Button asChild variant="outline" className="flex-1 border-gray-700 hover:bg-gray-700">
            <Link to={`/asset/${assetId}`} className="flex items-center justify-center">
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </Link>
          </Button>
        )}
        
        <Button asChild className="flex-1 bg-blue-600 hover:bg-blue-700">
          <Link to={`/asset/${assetId}`} className="flex items-center justify-center">
            Invest <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AssetCard;
