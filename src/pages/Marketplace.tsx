import { useState } from "react";
import { 
  BarChart, 
  Building, 
  Film, 
  GalleryVertical, 
  Search,
  Filter, 
  ArrowLeft, 
  ArrowRight,
  GitCompare,
  Coins,
  Calculator
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AssetCard from "@/components/AssetCard";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdvancedFilters from "@/components/marketplace/AdvancedFilters";
import AssetComparison from "@/components/marketplace/AssetComparison";
import AssetDetailsModal from "@/components/marketplace/AssetDetailsModal";
import AllAssetsContent from "@/components/marketplace/AllAssetsContent";
import FilmAssetsContent from "@/components/marketplace/FilmAssetsContent";
import RealEstateAssetsContent from "@/components/marketplace/RealEstateAssetsContent";
import ArtAssetsContent from "@/components/marketplace/ArtAssetsContent";
import CommoditiesAssetsContent from "@/components/marketplace/CommoditiesAssetsContent";
import TokenizationCalculator from "@/components/tokenize/TokenizationCalculator";
import { Link } from "react-router-dom";

interface DeployedToken {
  id: string;
  token_name: string;
  token_symbol: string;
  contract_address: string;
  is_active: boolean;
  investor_count: number | null;
  funding_raised: number | null;
  total_supply: number | null;
}

interface FilterOptions {
  assetTypes: string[];
  priceRange: [number, number];
  riskLevel: string[];
  fundingProgress: [number, number];
  expectedROI: [number, number];
  minInvestment: [number, number];
  sortBy: string;
}

interface Asset {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  price: string;
  progress: number;
  roi: string;
  risk: 'Low' | 'Medium' | 'High';
  minInvestment: string;
  expectedReturn: string;
}

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonAssets, setComparisonAssets] = useState<Asset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showAssetModal, setShowAssetModal] = useState(false);
  
  const [filters, setFilters] = useState<FilterOptions>({
    assetTypes: [],
    priceRange: [0, 50] as [number, number],
    riskLevel: [],
    fundingProgress: [0, 100] as [number, number],
    expectedROI: [0, 30] as [number, number],
    minInvestment: [0, 100] as [number, number],
    sortBy: 'newest'
  });
  
  const assetTypes = [
    { id: "all", label: "All Assets" },
    { id: "film", label: "Film IP", icon: Film },
    { id: "real-estate", label: "Real Estate", icon: Building },
    { id: "art", label: "Art", icon: GalleryVertical },
    { id: "commodities", label: "Commodities", icon: BarChart },
  ];
  
  // Real assets will be loaded from the database
  const featuredAssets: Asset[] = [];

  const handleAddToComparison = (asset: Asset | DeployedToken) => {
    if (comparisonAssets.length >= 3) {
      alert("You can compare up to 3 assets at a time");
      return;
    }
    
    const isAlreadyAdded = comparisonAssets.some(a => a.id === asset.id);
    if (isAlreadyAdded) {
      alert("Asset is already in comparison");
      return;
    }
    
    // Convert DeployedToken to Asset format if needed
    if ('token_name' in asset) {
      // This is a DeployedToken
      const convertedAsset: Asset = {
        id: asset.id,
        title: asset.token_name,
        description: `${asset.token_symbol} - ${asset.contract_address}`,
        image: '/placeholder-asset.jpg',
        tags: ['Tokenized'],
        price: asset.total_supply ? `${asset.total_supply}` : '0',
        progress: asset.funding_raised && asset.total_supply ? Math.min((asset.funding_raised / asset.total_supply) * 100, 100) : 0,
        roi: '12%',
        risk: 'Medium',
        minInvestment: '0.1',
        expectedReturn: '12%'
      };
      setComparisonAssets([...comparisonAssets, convertedAsset]);
    } else {
      // This is already an Asset
      setComparisonAssets([...comparisonAssets, asset]);
    }
    
    if (!showComparison) {
      setShowComparison(true);
    }
  };

  const handleRemoveFromComparison = (assetId: string) => {
    setComparisonAssets(comparisonAssets.filter(a => a.id !== assetId));
  };

  const handleClearComparison = () => {
    setComparisonAssets([]);
    setShowComparison(false);
  };

  const handleViewAssetDetails = (asset: Asset | DeployedToken) => {
    // Convert DeployedToken to Asset format if needed
    if ('token_name' in asset) {
      // This is a DeployedToken
      const convertedAsset: Asset = {
        id: asset.id,
        title: asset.token_name,
        description: `${asset.token_symbol} - ${asset.contract_address}`,
        image: '/placeholder-asset.jpg',
        tags: ['Tokenized'],
        price: asset.total_supply ? `${asset.total_supply}` : '0',
        progress: asset.funding_raised && asset.total_supply ? Math.min((asset.funding_raised / asset.total_supply) * 100, 100) : 0,
        roi: '12%',
        risk: 'Medium',
        minInvestment: '0.1',
        expectedReturn: '12%'
      };
      setSelectedAsset(convertedAsset);
    } else {
      // This is already an Asset
      setSelectedAsset(asset);
    }
    setShowAssetModal(true);
  };

  const handleClearFilters = () => {
    setFilters({
      assetTypes: [],
      priceRange: [0, 50] as [number, number],
      riskLevel: [],
      fundingProgress: [0, 100] as [number, number],
      expectedROI: [0, 30] as [number, number],
      minInvestment: [0, 100] as [number, number],
      sortBy: 'newest'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Marketplace Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-4">Asset Marketplace</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl">
            Discover and invest in tokenized real-world assets with full regulatory compliance
            and unprecedented liquidity.
          </p>
          
          {/* Tokenization CTA Banner */}
          <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-indigo-700 rounded-lg p-6 mb-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <Coins className="h-6 w-6 text-indigo-400" />
                  Want to Tokenize Your Assets?
                </h3>
                <p className="text-blue-100">
                  Transform your real-world assets into tradeable digital tokens with our comprehensive tokenization platform.
                </p>
              </div>
              <div className="flex gap-3">
                <Link to="/tokenize">
                  <Button className="bg-indigo-600 hover:bg-indigo-700">
                    Start Tokenizing
                  </Button>
                </Link>
                <Link to="/tokenize/process">
                  <Button variant="outline" className="border-indigo-600 text-indigo-400">
                    Learn Process
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Search & Filter */}
          <div className="flex flex-col lg:flex-row gap-4 max-w-6xl">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Search assets by name, type, or tag..." 
                className="pl-10 bg-gray-800 border-gray-700 text-white h-12"
              />
            </div>
            <div className="flex gap-2">
              <AdvancedFilters
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={handleClearFilters}
                isOpen={showFilters}
                onToggle={() => setShowFilters(!showFilters)}
              />
              {comparisonAssets.length > 0 && (
                <Button 
                  variant="outline" 
                  onClick={() => setShowComparison(!showComparison)}
                  className="border-blue-600 text-blue-400 h-12"
                >
                  <GitCompare className="mr-2 h-4 w-4" />
                  Compare ({comparisonAssets.length})
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-8">
        {/* Comparison Panel */}
        {showComparison && comparisonAssets.length > 0 && (
          <div className="mb-8">
            <AssetComparison
              assets={comparisonAssets}
              onRemoveAsset={handleRemoveFromComparison}
              onClearAll={handleClearComparison}
            />
          </div>
        )}

        {/* Tokenization Calculator Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-medium text-blue-400 flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tokenization Calculator
            </h3>
            <Link to="/tokenize/calculator">
              <Button variant="outline" className="border-blue-600 text-blue-400">
                Full Calculator
              </Button>
            </Link>
          </div>
          <TokenizationCalculator />
        </div>

        {/* Asset Type Tabs */}
        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Available Assets</h2>
            <TabsList className="bg-gray-800">
              {assetTypes.map(type => (
                <TabsTrigger 
                  key={type.id}
                  value={type.id}
                  className={`${activeTab === type.id ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
                >
                  {type.icon && <type.icon className="mr-1 h-4 w-4" />}
                  <span className="hidden md:inline">{type.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Featured Assets Section */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-medium text-blue-400">Featured Opportunities</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full h-8 w-8 p-0 border-gray-700">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full h-8 w-8 p-0 border-gray-700">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredAssets.length > 0 ? (
                featuredAssets.map((asset) => (
                  <AssetCard
                    key={asset.id}
                    title={asset.title}
                    description={asset.description}
                    image={asset.image}
                    tags={asset.tags}
                    price={asset.price}
                    progress={asset.progress}
                    roi={asset.roi}
                    risk={asset.risk}
                    minInvestment={asset.minInvestment}
                    onViewDetails={() => handleViewAssetDetails(asset)}
                    onAddToComparison={() => handleAddToComparison(asset)}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardContent className="p-8">
                      <h4 className="text-xl font-semibold text-gray-300 mb-2">No Assets Available Yet</h4>
                      <p className="text-gray-400 mb-4">
                        Assets will appear here once they have been approved and tokenized through our secure process.
                      </p>
                      <Link to="/tokenize">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          Tokenize Your Assets
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* All Asset Listings */}
          <TabsContent value="all" className="mt-0">
            <AllAssetsContent 
              onViewDetails={handleViewAssetDetails}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>
          <TabsContent value="film" className="mt-0">
            <h3 className="text-xl font-medium text-blue-400 mb-6">Film IP Opportunities</h3>
            <FilmAssetsContent 
              onViewDetails={handleViewAssetDetails}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>
          <TabsContent value="real-estate" className="mt-0">
            <h3 className="text-xl font-medium text-blue-400 mb-6">Real Estate Opportunities</h3>
            <RealEstateAssetsContent 
              onViewDetails={handleViewAssetDetails}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>
          <TabsContent value="art" className="mt-0">
            <h3 className="text-xl font-medium text-blue-400 mb-6">Art Opportunities</h3>
            <ArtAssetsContent 
              onViewDetails={handleViewAssetDetails}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>
          <TabsContent value="commodities" className="mt-0">
            <h3 className="text-xl font-medium text-blue-400 mb-6">Commodities Opportunities</h3>
            <CommoditiesAssetsContent 
              onViewDetails={handleViewAssetDetails}
              onAddToComparison={handleAddToComparison}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Asset Details Modal */}
      <AssetDetailsModal
        asset={selectedAsset}
        isOpen={showAssetModal}
        onClose={() => setShowAssetModal(false)}
      />
    </div>
  );
};

export default Marketplace;
