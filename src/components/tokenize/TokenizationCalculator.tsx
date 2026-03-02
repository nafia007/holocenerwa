
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp, Users, Coins } from "lucide-react";

const TokenizationCalculator = () => {
  const [assetValue, setAssetValue] = useState(1000000);
  const [assetType, setAssetType] = useState('real-estate');
  const [tokenPrice, setTokenPrice] = useState(1000);
  const [expectedROI, setExpectedROI] = useState([12]);
  const [holdingPeriod, setHoldingPeriod] = useState(5);
  const [results, setResults] = useState({
    totalTokens: 0,
    platformFee: 0,
    legalCosts: 0,
    annualReturn: 0,
    totalReturn: 0,
    breakEvenTime: 0
  });

  const assetTypes = {
    'real-estate': { fee: 0.025, legal: 50000, multiplier: 1 },
    'art': { fee: 0.03, legal: 30000, multiplier: 1.2 },
    'film-ip': { fee: 0.035, legal: 75000, multiplier: 1.5 },
    'commodities': { fee: 0.02, legal: 40000, multiplier: 0.8 }
  };

  useEffect(() => {
    const typeConfig = assetTypes[assetType as keyof typeof assetTypes];
    const totalTokens = Math.floor(assetValue / tokenPrice);
    const platformFee = assetValue * typeConfig.fee;
    const legalCosts = typeConfig.legal;
    const annualReturn = (assetValue * expectedROI[0] / 100) * typeConfig.multiplier;
    const totalReturn = annualReturn * holdingPeriod;
    const breakEvenTime = (platformFee + legalCosts) / annualReturn;

    setResults({
      totalTokens,
      platformFee,
      legalCosts,
      annualReturn,
      totalReturn,
      breakEvenTime
    });
  }, [assetValue, assetType, tokenPrice, expectedROI, holdingPeriod]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-white flex items-center justify-center gap-3">
            <Calculator className="h-8 w-8 text-indigo-500" />
            Tokenization Calculator
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Calculate the potential returns and costs associated with tokenizing your assets. 
            Adjust the parameters to see how different factors affect your investment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Parameters */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Asset Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="asset-value" className="text-gray-300">Asset Value</Label>
                <Input
                  id="asset-value"
                  type="number"
                  value={assetValue}
                  onChange={(e) => setAssetValue(Number(e.target.value))}
                  className="bg-gray-700 border-gray-600 text-white mt-2"
                  placeholder="Enter asset value in USD"
                />
              </div>

              <div>
                <Label htmlFor="asset-type" className="text-gray-300">Asset Type</Label>
                <Select value={assetType} onValueChange={setAssetType}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="art">Art & Collectibles</SelectItem>
                    <SelectItem value="film-ip">Film IP</SelectItem>
                    <SelectItem value="commodities">Commodities</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="token-price" className="text-gray-300">Token Price (USD)</Label>
                <Input
                  id="token-price"
                  type="number"
                  value={tokenPrice}
                  onChange={(e) => setTokenPrice(Number(e.target.value))}
                  className="bg-gray-700 border-gray-600 text-white mt-2"
                  placeholder="Price per token"
                />
              </div>

              <div>
                <Label className="text-gray-300">Expected Annual ROI: {expectedROI[0]}%</Label>
                <Slider
                  value={expectedROI}
                  onValueChange={setExpectedROI}
                  max={30}
                  min={5}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>5%</span>
                  <span>30%</span>
                </div>
              </div>

              <div>
                <Label htmlFor="holding-period" className="text-gray-300">Holding Period (Years)</Label>
                <Input
                  id="holding-period"
                  type="number"
                  value={holdingPeriod}
                  onChange={(e) => setHoldingPeriod(Number(e.target.value))}
                  className="bg-gray-700 border-gray-600 text-white mt-2"
                  min="1"
                  max="20"
                />
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Tokenization Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Coins className="h-4 w-4 text-indigo-400" />
                    <span className="text-gray-400 text-sm">Total Tokens</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatNumber(results.totalTokens)}
                  </div>
                </div>

                <div className="bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-indigo-400" />
                    <span className="text-gray-400 text-sm">Token Price</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatCurrency(tokenPrice)}
                  </div>
                </div>

                <div className="bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-gray-400 text-sm">Annual Return</span>
                  </div>
                  <div className="text-2xl font-bold text-green-400">
                    {formatCurrency(results.annualReturn)}
                  </div>
                </div>

                <div className="bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-gray-400 text-sm">Total Return</span>
                  </div>
                  <div className="text-2xl font-bold text-green-400">
                    {formatCurrency(results.totalReturn)}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-700">
                <h4 className="text-white font-medium">Cost Breakdown</h4>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Platform Fee</span>
                  <span className="text-white font-medium">{formatCurrency(results.platformFee)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Legal Costs</span>
                  <span className="text-white font-medium">{formatCurrency(results.legalCosts)}</span>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-gray-700">
                  <span className="text-gray-400">Total Setup Cost</span>
                  <span className="text-white font-bold">
                    {formatCurrency(results.platformFee + results.legalCosts)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Break-even Time</span>
                  <span className="text-white font-medium">
                    {results.breakEvenTime.toFixed(1)} years
                  </span>
                </div>
              </div>

              <Button className="w-full mt-6">
                Generate Detailed Report
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <Card className="mt-8 bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Key Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium text-indigo-400 mb-2">Liquidity Improvement</h4>
                <p className="text-gray-300 text-sm">
                  Tokenization can improve asset liquidity by up to 85%, allowing for 
                  fractional ownership and easier transfers.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-indigo-400 mb-2">Market Access</h4>
                <p className="text-gray-300 text-sm">
                  Access to global investors increases potential buyer pool by 10-50x 
                  compared to traditional asset sales.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-indigo-400 mb-2">Cost Efficiency</h4>
                <p className="text-gray-300 text-sm">
                  Reduce transaction costs by 40-60% through automated compliance 
                  and streamlined transfer processes.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TokenizationCalculator;
