import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Rocket, TrendingUp } from 'lucide-react';
import { useThirdweb } from '@/context/ThirdwebProvider';

export function RealTimePortfolio() {
  const { isConnected } = useThirdweb();

  if (!isConnected) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-muted-foreground">Connect your wallet to view portfolio analytics</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Portfolio Analytics
          </CardTitle>
        </CardHeader>
        <CardContent className="py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Rocket className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Real-time portfolio tracking and analytics will be available once you start investing 
              in tokenized assets on our platform.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Available after platform launch</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
