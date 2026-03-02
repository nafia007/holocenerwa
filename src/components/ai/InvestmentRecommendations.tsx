import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Clock, Rocket, Sparkles } from 'lucide-react';

export function InvestmentRecommendations() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary rounded-full">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">AI Investment Advisor</h2>
              <p className="text-muted-foreground">Get personalized investment recommendations</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon State */}
      <Card className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Rocket className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Our AI-powered investment advisor will analyze market trends, your risk profile, 
              and portfolio composition to provide personalized recommendations.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Launching with platform</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
