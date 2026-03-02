
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, 
  Globe, 
  Shield, 
  TrendingUp, 
  Users, 
  Clock,
  PieChart,
  Lock,
  FileCheck,
  Smartphone
} from "lucide-react";

const TokenizationBenefits = () => {
  const benefits = [
    {
      icon: <Zap className="h-8 w-8 text-yellow-500" />,
      title: "Enhanced Liquidity",
      description: "Transform illiquid assets into tradeable digital tokens",
      metrics: [
        { label: "Liquidity Improvement", value: 85, unit: "%" },
        { label: "Settlement Time", value: 95, unit: "% faster" },
        { label: "Transaction Cost Reduction", value: 60, unit: "%" }
      ],
      features: [
        "24/7 trading capabilities",
        "Fractional ownership opportunities",
        "Instant settlement and clearing",
        "Reduced bid-ask spreads"
      ]
    },
    {
      icon: <Globe className="h-8 w-8 text-blue-500" />,
      title: "Global Market Access",
      description: "Reach investors worldwide with regulatory compliance",
      metrics: [
        { label: "Market Reach Expansion", value: 75, unit: "x" },
        { label: "Investor Pool Growth", value: 1200, unit: "%" },
        { label: "Geographic Coverage", value: 45, unit: " countries" }
      ],
      features: [
        "Cross-border investment facilitation",
        "Multi-jurisdiction compliance",
        "Currency flexibility",
        "Time zone independent trading"
      ]
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "Democratized Access",
      description: "Lower investment barriers for retail investors",
      metrics: [
        { label: "Minimum Investment Reduction", value: 95, unit: "%" },
        { label: "Investor Accessibility", value: 80, unit: "x higher" },
        { label: "Participation Cost", value: 70, unit: "% lower" }
      ],
      features: [
        "Fractional ownership from $100",
        "Simplified investment process",
        "Educational resources included",
        "Mobile-first user experience"
      ]
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-500" />,
      title: "Enhanced Security",
      description: "Blockchain-based ownership with automated compliance",
      metrics: [
        { label: "Security Level", value: 99.9, unit: "%" },
        { label: "Compliance Automation", value: 90, unit: "%" },
        { label: "Fraud Reduction", value: 85, unit: "%" }
      ],
      features: [
        "Immutable ownership records",
        "Automated KYC/AML compliance",
        "Smart contract security",
        "Multi-signature protection"
      ]
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-red-500" />,
      title: "Improved Returns",
      description: "Optimize asset performance through data-driven insights",
      metrics: [
        { label: "Portfolio Efficiency", value: 25, unit: "% increase" },
        { label: "Management Cost Reduction", value: 40, unit: "%" },
        { label: "Return Optimization", value: 18, unit: "% higher" }
      ],
      features: [
        "Real-time performance tracking",
        "Predictive analytics",
        "Automated dividend distribution",
        "Dynamic pricing mechanisms"
      ]
    },
    {
      icon: <Clock className="h-8 w-8 text-indigo-500" />,
      title: "Operational Efficiency",
      description: "Streamline processes with smart contract automation",
      metrics: [
        { label: "Process Automation", value: 80, unit: "%" },
        { label: "Time Savings", value: 75, unit: "%" },
        { label: "Error Reduction", value: 92, unit: "%" }
      ],
      features: [
        "Automated compliance checks",
        "Smart contract execution",
        "Digital document management",
        "Integrated reporting systems"
      ]
    }
  ];

  const comparisonData = [
    {
      aspect: "Investment Minimum",
      traditional: "$100,000+",
      tokenized: "$100+",
      improvement: "99.9% reduction"
    },
    {
      aspect: "Settlement Time",
      traditional: "2-4 weeks",
      tokenized: "Minutes",
      improvement: "99.8% faster"
    },
    {
      aspect: "Transaction Costs",
      traditional: "3-5%",
      tokenized: "0.5-1%",
      improvement: "75% lower"
    },
    {
      aspect: "Market Hours",
      traditional: "Business hours",
      tokenized: "24/7",
      improvement: "Always accessible"
    },
    {
      aspect: "Geographic Access",
      traditional: "Local/Regional",
      tokenized: "Global",
      improvement: "Unlimited reach"
    }
  ];

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-white">Tokenization Benefits</h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Discover how asset tokenization revolutionizes traditional investment structures, 
            creating new opportunities for both asset owners and investors.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all group">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-gray-900/50 rounded-lg group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-white">{benefit.title}</CardTitle>
                </div>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Metrics */}
                <div className="space-y-3">
                  {benefit.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{metric.label}</span>
                        <span className="text-white font-medium">
                          {metric.value}{metric.unit}
                        </span>
                      </div>
                      <Progress 
                        value={typeof metric.value === 'number' && metric.value <= 100 ? metric.value : 100} 
                        className="h-2" 
                      />
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="pt-4 border-t border-gray-700">
                  <h4 className="text-white font-medium mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <Card className="bg-gray-800 border-gray-700 mb-12">
          <CardHeader>
            <CardTitle className="text-white text-center">Traditional vs. Tokenized Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 text-gray-300">Aspect</th>
                    <th className="text-left py-3 text-gray-300">Traditional</th>
                    <th className="text-left py-3 text-gray-300">Tokenized</th>
                    <th className="text-left py-3 text-gray-300">Improvement</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-b border-gray-700/50">
                      <td className="py-4 text-white font-medium">{row.aspect}</td>
                      <td className="py-4 text-gray-400">{row.traditional}</td>
                      <td className="py-4 text-green-400">{row.tokenized}</td>
                      <td className="py-4 text-blue-400">{row.improvement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Impact Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">$2.3T</div>
            <div className="text-gray-300 text-sm">Total Addressable Market</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">156%</div>
            <div className="text-gray-300 text-sm">Average ROI Improvement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">85%</div>
            <div className="text-gray-300 text-sm">Cost Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-gray-300 text-sm">Market Accessibility</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenizationBenefits;
