import React from 'react';
import SEOHead from '@/components/SEOHead';
import { AdvancedOrderBook } from '@/components/trading/AdvancedOrderBook';

export default function Trading() {
  return (
    <>
      <SEOHead 
        title="Advanced Trading Platform - Order Book & Real-Time Trading"
        description="Professional trading interface with advanced order book, real-time market data, and sophisticated trading tools for tokenized assets."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Advanced Trading</h1>
          <p className="text-xl text-muted-foreground">
            Professional trading tools with real-time order book and advanced market analysis
          </p>
        </div>
        <AdvancedOrderBook />
      </div>
    </>
  );
}