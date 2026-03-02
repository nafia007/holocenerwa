
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, TrendingUp, DollarSign, Calendar, Users } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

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

interface AssetComparisonProps {
  assets: Asset[];
  onRemoveAsset: (assetId: string) => void;
  onClearAll: () => void;
}

const AssetComparison = ({ assets, onRemoveAsset, onClearAll }: AssetComparisonProps) => {
  if (assets.length === 0) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-8 text-center">
          <p className="text-gray-400">No assets selected for comparison</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Asset Comparison</h3>
        <Button variant="outline" onClick={onClearAll} className="border-gray-700">
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <Card key={asset.id} className="bg-gray-800 border-gray-700 relative">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-red-600"
              onClick={() => onRemoveAsset(asset.id)}
            >
              <X className="h-4 w-4" />
            </Button>
            
            <CardHeader className="pb-3">
              <img 
                src={asset.image} 
                alt={asset.title}
                className="w-full h-32 object-cover rounded-md mb-3"
              />
              <CardTitle className="text-lg">{asset.title}</CardTitle>
              <div className="flex flex-wrap gap-1">
                {asset.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4 text-green-400" />
                  <span className="text-gray-400">Price:</span>
                </div>
                <span className="font-semibold">{asset.price}</span>
                
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  <span className="text-gray-400">ROI:</span>
                </div>
                <span className="font-semibold text-green-400">{asset.roi}</span>
                
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-purple-400" />
                  <span className="text-gray-400">Risk:</span>
                </div>
                <Badge 
                  variant={asset.risk === 'Low' ? 'default' : asset.risk === 'Medium' ? 'secondary' : 'destructive'}
                  className="w-fit"
                >
                  {asset.risk}
                </Badge>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Funding Progress</span>
                  <span className="text-blue-400">{asset.progress}%</span>
                </div>
                <Progress value={asset.progress} className="h-2" />
              </div>
              
              <div className="pt-2 border-t border-gray-700">
                <div className="text-xs text-gray-400 mb-1">Min Investment: {asset.minInvestment}</div>
                <div className="text-xs text-gray-400">Expected Return: {asset.expectedReturn}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AssetComparison;
