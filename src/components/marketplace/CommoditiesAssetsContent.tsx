import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart, Clock, Rocket } from 'lucide-react';

interface CommoditiesAssetsContentProps {
  onViewDetails: (asset: unknown) => void;
  onAddToComparison: (asset: unknown) => void;
}

const CommoditiesAssetsContent = ({ onViewDetails, onAddToComparison }: CommoditiesAssetsContentProps) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <BarChart className="h-6 w-6 text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold">Commodities Assets</h2>
      </div>
      
      <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700">
        <CardContent className="py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-500/10 mb-6">
              <Rocket className="h-10 w-10 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Tokenized commodities including precious metals, agricultural land, 
              energy resources, and sustainable investments.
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

export default CommoditiesAssetsContent;
