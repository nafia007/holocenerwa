import React from 'react';
import SEOHead from '@/components/SEOHead';
import { SocialTrading } from '@/components/social/SocialTrading';

export default function SocialHub() {
  return (
    <>
      <SEOHead 
        title="Social Trading Hub - Follow & Copy Successful Traders"
        description="Connect with top traders, copy their strategies, and build your network in the tokenized asset trading community."
      />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Social Trading Hub</h1>
          <p className="text-xl text-muted-foreground">
            Follow top traders, copy their strategies, and learn from the community
          </p>
        </div>
        <SocialTrading />
      </div>
    </>
  );
}