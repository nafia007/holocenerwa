import React, { useState, useEffect } from 'react';
import { Film, Building, GalleryVertical, BarChart, Clock, Rocket } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import AssetCard from '@/components/AssetCard';

interface AllAssetsContentProps {
  onViewDetails: (asset: DeployedToken) => void;
  onAddToComparison: (asset: DeployedToken) => void;
}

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

const AllAssetsContent = ({ onViewDetails, onAddToComparison }: AllAssetsContentProps) => {
  const [assets, setAssets] = useState<DeployedToken[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeployedTokens();
  }, []);

  const fetchDeployedTokens = async () => {
    try {
      const { data, error } = await supabase
        .from('deployed_tokens')
        .select('*')
        .eq('is_active', true);

      if (error) throw error;
      setAssets(data || []);
    } catch (error) {
      console.error('Error fetching deployed tokens:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: "Film IP", count: 0, icon: Film, color: "from-rose-500 to-rose-700" },
    { name: "Real Estate", count: 0, icon: Building, color: "from-emerald-500 to-emerald-700" },
    { name: "Art", count: 0, icon: GalleryVertical, color: "from-amber-500 to-amber-700" },
    { name: "Commodities", count: 0, icon: BarChart, color: "from-blue-500 to-blue-700" }
  ];

  return (
    <div>
      {/* Asset Categories with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {categories.map((category) => (
          <Card key={category.name} className="bg-gray-800 border-gray-700 overflow-hidden">
            <CardContent className="p-0">
              <div className={`bg-gradient-to-r ${category.color} p-4 flex justify-between items-center`}>
                <span className="font-semibold text-lg">{category.name}</span>
                <category.icon className="h-6 w-6" />
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold mb-1">{category.count}</div>
                <div className="text-sm text-gray-400">Available Assets</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Assets Listing */}
      <h3 className="text-xl font-medium text-blue-400 mb-6">Recent Listings</h3>
      
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : assets.length === 0 ? (
        <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700">
          <CardContent className="py-16">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Rocket className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Coming Soon</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We're preparing exciting real-world asset investment opportunities. 
                Be the first to know when our marketplace goes live.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Launching Q1 2026</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assets.map((asset) => (
            <AssetCard 
              key={asset.id}
              title={asset.token_name} 
              description={`Investment token: ${asset.token_symbol}`}
              image="/placeholder.svg"
              tags={["Token"]}
              price={`${asset.funding_raised || 0} raised`}
              progress={0}
              onViewDetails={() => onViewDetails(asset)}
              onAddToComparison={() => onAddToComparison(asset)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllAssetsContent;
