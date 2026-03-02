import React from 'react';
import SEOHead from '@/components/SEOHead';
import { InvestmentRecommendations } from '@/components/ai/InvestmentRecommendations';

export default function Recommendations() {
  return (
    <>
      <SEOHead 
        title="AI Investment Recommendations - Smart Portfolio Optimization"
        description="Get personalized investment recommendations powered by AI, with advanced market analysis and risk-adjusted portfolio suggestions."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">AI Investment Recommendations</h1>
          <p className="text-xl text-muted-foreground">
            Discover personalized investment opportunities powered by advanced AI algorithms
          </p>
        </div>
        <InvestmentRecommendations />
      </div>
    </>
  );
}