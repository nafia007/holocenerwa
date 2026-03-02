
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, SlidersHorizontal } from 'lucide-react';

interface FilterOptions {
  assetTypes: string[];
  priceRange: [number, number];
  riskLevel: string[];
  fundingProgress: [number, number];
  expectedROI: [number, number];
  minInvestment: [number, number];
  sortBy: string;
}

interface AdvancedFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

const AdvancedFilters = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters, 
  isOpen, 
  onToggle 
}: AdvancedFiltersProps) => {
  const assetTypeOptions = [
    'Film IP', 'Real Estate', 'Art', 'Commodities', 
    'Technology', 'Agriculture', 'Energy', 'Healthcare'
  ];
  
  const riskLevelOptions = ['Low', 'Medium', 'High'];
  
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'progress-high', label: 'Progress: High to Low' },
    { value: 'roi-high', label: 'ROI: High to Low' }
  ];

  const updateFilter = (key: keyof FilterOptions, value: string | number | boolean | string[] | number[]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleAssetType = (type: string) => {
    const newTypes = filters.assetTypes.includes(type)
      ? filters.assetTypes.filter(t => t !== type)
      : [...filters.assetTypes, type];
    updateFilter('assetTypes', newTypes);
  };

  const toggleRiskLevel = (level: string) => {
    const newLevels = filters.riskLevel.includes(level)
      ? filters.riskLevel.filter(l => l !== level)
      : [...filters.riskLevel, level];
    updateFilter('riskLevel', newLevels);
  };

  if (!isOpen) {
    return (
      <Button 
        variant="outline" 
        onClick={onToggle}
        className="border-gray-700 text-white hover:bg-gray-800"
      >
        <SlidersHorizontal className="mr-2 h-4 w-4" />
        Advanced Filters
      </Button>
    );
  }

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg text-white">Advanced Filters</CardTitle>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            Clear All
          </Button>
          <Button variant="ghost" size="sm" onClick={onToggle}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Asset Types */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">Asset Types</h4>
          <div className="flex flex-wrap gap-2">
            {assetTypeOptions.map((type) => (
              <Badge
                key={type}
                variant={filters.assetTypes.includes(type) ? "default" : "secondary"}
                className="cursor-pointer hover:bg-blue-600 transition-colors"
                onClick={() => toggleAssetType(type)}
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">
            Price Range: ${filters.priceRange[0]}M - ${filters.priceRange[1]}M
          </h4>
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilter('priceRange', value)}
            max={50}
            min={0}
            step={0.5}
            className="w-full"
          />
        </div>

        {/* Risk Level */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">Risk Level</h4>
          <div className="flex gap-3">
            {riskLevelOptions.map((level) => (
              <div key={level} className="flex items-center space-x-2">
                <Checkbox
                  id={level}
                  checked={filters.riskLevel.includes(level)}
                  onCheckedChange={() => toggleRiskLevel(level)}
                />
                <label htmlFor={level} className="text-sm text-gray-300 cursor-pointer">
                  {level}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Funding Progress */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">
            Funding Progress: {filters.fundingProgress[0]}% - {filters.fundingProgress[1]}%
          </h4>
          <Slider
            value={filters.fundingProgress}
            onValueChange={(value) => updateFilter('fundingProgress', value)}
            max={100}
            min={0}
            step={5}
            className="w-full"
          />
        </div>

        {/* Expected ROI */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">
            Expected ROI: {filters.expectedROI[0]}% - {filters.expectedROI[1]}%
          </h4>
          <Slider
            value={filters.expectedROI}
            onValueChange={(value) => updateFilter('expectedROI', value)}
            max={30}
            min={0}
            step={1}
            className="w-full"
          />
        </div>

        {/* Sort By */}
        <div>
          <h4 className="text-sm font-medium text-white mb-3">Sort By</h4>
          <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
            <SelectTrigger className="bg-gray-700 border-gray-600">
              <SelectValue placeholder="Select sorting option" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdvancedFilters;
