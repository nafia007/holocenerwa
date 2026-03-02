
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingUp, DollarSign, Percent, Clock, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

const TokenizationCalculatorPage = () => {
  const [assetValue, setAssetValue] = useState(1000000);
  const [tokenPrice, setTokenPrice] = useState(100);
  const [platformFee, setPlatformFee] = useState([2.5]);
  const [legalFees, setLegalFees] = useState(25000);
  const [marketingBudget, setMarketingBudget] = useState(50000);
  const [expectedROI, setExpectedROI] = useState([12]);
  const [investmentPeriod, setInvestmentPeriod] = useState(5);
  const [assetType, setAssetType] = useState('real-estate');

  const totalTokens = Math.floor(assetValue / tokenPrice);
  const totalFees = (assetValue * platformFee[0] / 100) + legalFees + marketingBudget;
  const netProceeds = assetValue - totalFees;
  const projectedReturns = assetValue * (expectedROI[0] / 100) * investmentPeriod;
  const totalValue = assetValue + projectedReturns;

  const assetTypes = [
    { value: 'real-estate', label: 'Real Estate', multiplier: 1.0 },
    { value: 'art', label: 'Art & Collectibles', multiplier: 1.2 },
    { value: 'film-ip', label: 'Film IP', multiplier: 1.5 },
    { value: 'commodities', label: 'Commodities', multiplier: 0.8 },
    { value: 'business', label: 'Business Assets', multiplier: 1.1 }
  ];

  const selectedAssetType = assetTypes.find(type => type.value === assetType);
  const adjustedFees = totalFees * (selectedAssetType?.multiplier || 1.0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Calculator className="h-8 w-8 text-indigo-400" />
            <h1 className="text-4xl font-bold">Tokenization Calculator</h1>
          </div>
          <p className="text-xl text-indigo-100 max-w-3xl">
            Calculate the costs, returns, and structure of tokenizing your assets. 
            Get detailed projections to make informed decisions.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-400" />
                  Asset Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="asset-type" className="text-gray-300">Asset Type</Label>
                  <Select value={assetType} onValueChange={setAssetType}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-700 border-gray-600">
                      {assetTypes.map(type => (
                        <SelectItem key={type.value} value={type.value} className="text-white">
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="asset-value" className="text-gray-300">Asset Value (USD)</Label>
                  <Input
                    id="asset-value"
                    type="number"
                    value={assetValue}
                    onChange={(e) => setAssetValue(Number(e.target.value))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="token-price" className="text-gray-300">Token Price (USD)</Label>
                  <Input
                    id="token-price"
                    type="number"
                    value={tokenPrice}
                    onChange={(e) => setTokenPrice(Number(e.target.value))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label className="text-gray-300">Platform Fee (%): {platformFee[0]}%</Label>
                  <Slider
                    value={platformFee}
                    onValueChange={setPlatformFee}
                    max={10}
                    min={1}
                    step={0.5}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-400" />
                  Cost Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="legal-fees" className="text-gray-300">Legal & Compliance Fees (USD)</Label>
                  <Input
                    id="legal-fees"
                    type="number"
                    value={legalFees}
                    onChange={(e) => setLegalFees(Number(e.target.value))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="marketing-budget" className="text-gray-300">Marketing Budget (USD)</Label>
                  <Input
                    id="marketing-budget"
                    type="number"
                    value={marketingBudget}
                    onChange={(e) => setMarketingBudget(Number(e.target.value))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label className="text-gray-300">Expected Annual ROI (%): {expectedROI[0]}%</Label>
                  <Slider
                    value={expectedROI}
                    onValueChange={setExpectedROI}
                    max={25}
                    min={5}
                    step={0.5}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="investment-period" className="text-gray-300">Investment Period (Years)</Label>
                  <Input
                    id="investment-period"
                    type="number"
                    value={investmentPeriod}
                    onChange={(e) => setInvestmentPeriod(Number(e.target.value))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border-indigo-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  Tokenization Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Total Tokens</p>
                    <p className="text-2xl font-bold text-white">{totalTokens.toLocaleString()}</p>
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Token Price</p>
                    <p className="text-2xl font-bold text-green-400">${tokenPrice}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Asset Value</span>
                    <span className="text-white font-semibold">${assetValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Platform Fee ({platformFee[0]}%)</span>
                    <span className="text-red-400">-${(assetValue * platformFee[0] / 100).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Legal & Compliance</span>
                    <span className="text-red-400">-${legalFees.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Marketing Budget</span>
                    <span className="text-red-400">-${marketingBudget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-600 pt-2">
                    <span className="text-white font-semibold">Net Proceeds</span>
                    <span className="text-green-400 font-bold">${(assetValue - adjustedFees).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-400" />
                  Projected Returns ({investmentPeriod} Years)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 p-4 rounded-lg border border-green-700">
                    <p className="text-gray-400 text-sm">Total Projected Value</p>
                    <p className="text-3xl font-bold text-green-400">${totalValue.toLocaleString()}</p>
                    <p className="text-green-300 text-sm">
                      +${projectedReturns.toLocaleString()} ({(projectedReturns / assetValue * 100).toFixed(1)}% growth)
                    </p>
                  </div>
                  <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Annual ROI</p>
                    <p className="text-xl font-bold text-blue-400">{expectedROI[0]}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Link to="/tokenize/submit" className="flex-1">
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                  Start Tokenization
                </Button>
              </Link>
              <Link to="/tokenize/process" className="flex-1">
                <Button variant="outline" className="w-full border-gray-600">
                  Learn Process
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenizationCalculatorPage;
