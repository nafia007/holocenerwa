
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingUp, DollarSign, Calendar } from 'lucide-react';

interface InvestmentCalculatorProps {
  assetPrice: string;
  expectedROI: number;
  minInvestment: string;
}

const InvestmentCalculator = ({ assetPrice, expectedROI, minInvestment }: InvestmentCalculatorProps) => {
  const [investmentAmount, setInvestmentAmount] = useState(parseFloat(minInvestment.replace(/[^0-9.]/g, '')));
  const [timeHorizon, setTimeHorizon] = useState([2]);
  const [results, setResults] = useState({
    totalReturn: 0,
    profit: 0,
    annualizedReturn: 0,
    ownership: 0
  });

  const assetPriceNum = parseFloat(assetPrice.replace(/[^0-9.]/g, ''));
  const minInvestmentNum = parseFloat(minInvestment.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    calculateReturns();
  }, [investmentAmount, timeHorizon, expectedROI]);

  const calculateReturns = () => {
    const years = timeHorizon[0];
    const totalReturn = investmentAmount * Math.pow(1 + expectedROI / 100, years);
    const profit = totalReturn - investmentAmount;
    const annualizedReturn = (Math.pow(totalReturn / investmentAmount, 1 / years) - 1) * 100;
    const ownership = (investmentAmount / assetPriceNum) * 100;

    setResults({
      totalReturn,
      profit,
      annualizedReturn,
      ownership
    });
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(2)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount.toFixed(0)}`;
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Calculator className="h-5 w-5 text-blue-400" />
          Investment Calculator
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="investment" className="text-gray-300">Investment Amount</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="investment"
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(parseFloat(e.target.value) || 0)}
                min={minInvestmentNum}
                className="pl-10 bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Minimum: {formatCurrency(minInvestmentNum)}
            </p>
          </div>

          <div>
            <Label className="text-gray-300">
              Time Horizon: {timeHorizon[0]} year{timeHorizon[0] !== 1 ? 's' : ''}
            </Label>
            <div className="mt-2">
              <Slider
                value={timeHorizon}
                onValueChange={setTimeHorizon}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 year</span>
                <span>10 years</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-700 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Ownership</div>
            <div className="text-lg font-semibold text-blue-400">
              {results.ownership.toFixed(2)}%
            </div>
          </div>
          
          <div className="text-center p-3 bg-gray-700 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Total Return</div>
            <div className="text-lg font-semibold text-green-400">
              {formatCurrency(results.totalReturn)}
            </div>
          </div>
          
          <div className="text-center p-3 bg-gray-700 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Profit</div>
            <div className="text-lg font-semibold text-green-400">
              {formatCurrency(results.profit)}
            </div>
          </div>
          
          <div className="text-center p-3 bg-gray-700 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Annual ROI</div>
            <div className="text-lg font-semibold text-yellow-400">
              {results.annualizedReturn.toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            <TrendingUp className="h-4 w-4" />
            <span>Based on {expectedROI}% expected annual return</span>
          </div>
          <p className="text-xs text-gray-500">
            This is a projection based on historical data and market assumptions. 
            Actual returns may vary and past performance does not guarantee future results.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentCalculator;
