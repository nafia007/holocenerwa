import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Building, Clock, Rocket } from 'lucide-react';

interface RealEstateAssetsContentProps {
  onViewDetails: (asset: unknown) => void;
  onAddToComparison: (asset: unknown) => void;
}

const RealEstateAssetsContent = ({ onViewDetails, onAddToComparison }: RealEstateAssetsContentProps) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-500/20 rounded-lg">
          <Building className="h-6 w-6 text-emerald-400" />
        </div>
        <h2 className="text-xl font-semibold">Real Estate Assets</h2>
      </div>
      
      <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700">
        <CardContent className="py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 mb-6">
              <Rocket className="h-10 w-10 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Tokenized real estate investments including commercial properties, 
              residential complexes, and industrial facilities will be available soon.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Launching Q1 2026</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealEstateAssetsContent;
