
import React from 'react';
import { Check, X } from "lucide-react";

const TokenizationComparison = () => {
  const comparisons = [
    {
      feature: "Minimum Investment",
      traditional: "$100,000+",
      tokenized: "As low as $1,000",
      benefit: true
    },
    {
      feature: "Liquidity",
      traditional: "Limited, lengthy process",
      tokenized: "Enhanced through secondary markets",
      benefit: true
    },
    {
      feature: "Transaction Speed",
      traditional: "Days to weeks",
      tokenized: "Minutes to hours",
      benefit: true
    },
    {
      feature: "Global Accessibility",
      traditional: "Limited by geography",
      tokenized: "Global with regulatory compliance",
      benefit: true
    },
    {
      feature: "Transparency",
      traditional: "Periodic reports",
      tokenized: "Real-time on-chain data",
      benefit: true
    },
    {
      feature: "Management Costs",
      traditional: "2-5% annually",
      tokenized: "0.5-2% annually",
      benefit: true
    },
    {
      feature: "Compliance",
      traditional: "Manual verification",
      tokenized: "Automated compliance",
      benefit: true
    },
    {
      feature: "Secondary Trading",
      traditional: "Limited options, high friction",
      tokenized: "Multiple venues, low friction",
      benefit: true
    }
  ];
  
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">Traditional vs. Tokenized Assets</h2>
        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
          See how tokenized assets compare to traditional investment structures across key metrics
        </p>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="pb-4 text-left text-gray-400 font-normal">Feature</th>
                <th className="pb-4 text-left text-gray-400 font-normal">Traditional Structure</th>
                <th className="pb-4 text-left text-gray-400 font-normal">Tokenized Structure</th>
                <th className="pb-4 text-center text-gray-400 font-normal">Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {comparisons.map((item, index) => (
                <tr key={index} className="hover:bg-gray-800/50">
                  <td className="py-4 pr-6 text-white font-medium">{item.feature}</td>
                  <td className="py-4 pr-6 text-gray-300">{item.traditional}</td>
                  <td className="py-4 pr-6 text-indigo-400">{item.tokenized}</td>
                  <td className="py-4 text-center">
                    {item.benefit ? (
                      <div className="mx-auto w-6 h-6 rounded-full bg-green-900/30 flex items-center justify-center">
                        <Check className="h-4 w-4 text-green-500" />
                      </div>
                    ) : (
                      <div className="mx-auto w-6 h-6 rounded-full bg-red-900/30 flex items-center justify-center">
                        <X className="h-4 w-4 text-red-500" />
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-10 bg-indigo-900/30 border border-indigo-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-white">Key Takeaway</h3>
          <p className="text-gray-300">
            Tokenized assets offer significant advantages in terms of accessibility, liquidity, and efficiency 
            while maintaining or enhancing regulatory compliance and investor protections. This makes previously 
            exclusive investment opportunities available to a much wider range of qualified investors.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TokenizationComparison;
