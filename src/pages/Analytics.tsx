import React from 'react';
import SEOHead from '@/components/SEOHead';
import { RealTimePortfolio } from '@/components/analytics/RealTimePortfolio';

export default function Analytics() {
  return (
    <>
      <SEOHead 
        title="Portfolio Analytics - Advanced Real-Time Investment Tracking"
        description="Track your tokenized asset portfolio performance with real-time analytics, risk assessment, and detailed performance metrics."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Portfolio Analytics</h1>
          <p className="text-xl text-muted-foreground">
            Monitor your investments with advanced analytics and real-time performance tracking
          </p>
        </div>
        <RealTimePortfolio />
      </div>
    </>
  );
}