import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Users, DollarSign, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FractionalOwnership = () => {
  const benefits = [
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Lower Investment Barriers",
      description: "Access premium assets with investments starting from $1,000 instead of millions."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Diversified Portfolio",
      description: "Spread your investment across multiple high-value assets to reduce risk."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Enhanced Liquidity",
      description: "Trade your fractional ownership tokens on our secondary marketplace."
    },
    {
      icon: <PieChart className="h-8 w-8 text-primary" />,
      title: "Proportional Returns",
      description: "Receive dividends and appreciation proportional to your ownership stake."
    }
  ];

  const examples = [
    {
      asset: "Manhattan Real Estate",
      totalValue: "$50,000,000",
      minInvestment: "$10,000",
      ownership: "0.02%"
    },
    {
      asset: "Hollywood Film IP",
      totalValue: "$25,000,000",
      minInvestment: "$5,000",
      ownership: "0.02%"
    },
    {
      asset: "Fine Art Collection",
      totalValue: "$10,000,000",
      minInvestment: "$2,500",
      ownership: "0.025%"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Fractional Ownership Features | Real World Asset Platform"
        description="Learn about fractional ownership opportunities that allow you to invest in premium assets with lower barriers and enhanced liquidity."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Fractional Ownership
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Own a piece of premium assets without the premium price. Our fractional ownership model democratizes access to high-value investments.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/20">
                        {benefit.icon}
                      </div>
                      <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Investment Examples</h2>
            <div className="space-y-6">
              {examples.map((example, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Asset</h3>
                        <p className="text-sm">{example.asset}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Total Value</h3>
                        <p className="text-sm">{example.totalValue}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Min Investment</h3>
                        <p className="text-sm">{example.minInvestment}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Ownership</h3>
                        <p className="text-sm">{example.ownership}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Choose Your Asset</h3>
                  <p className="text-muted-foreground">Browse our curated selection of premium assets available for fractional investment.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Invest Your Amount</h3>
                  <p className="text-muted-foreground">Purchase tokens representing your fractional ownership stake in the asset.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Earn Returns</h3>
                  <p className="text-muted-foreground">Receive proportional dividends and benefit from asset appreciation.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Trade Anytime</h3>
                  <p className="text-muted-foreground">Buy or sell your ownership tokens on our secondary marketplace for enhanced liquidity.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/marketplace" className="flex items-center">
                Explore Investments <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FractionalOwnership;