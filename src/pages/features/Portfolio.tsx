import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, TrendingUp, FileText, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PortfolioManagement = () => {
  const features = [
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Asset Overview",
      description: "Comprehensive view of all your tokenized assets with real-time valuations and performance metrics."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Performance Tracking",
      description: "Detailed tracking of portfolio performance with historical data and trend analysis."
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Tax Reporting",
      description: "Automated generation of tax reports and compliance documents for easy filing."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Risk Management",
      description: "Advanced risk assessment tools with diversification recommendations and alerts."
    }
  ];

  const tools = [
    {
      name: "Asset Allocation",
      description: "Visual breakdown of your portfolio by asset class, geography, and risk level."
    },
    {
      name: "Rebalancing Tools",
      description: "Smart recommendations for portfolio rebalancing based on your investment goals."
    },
    {
      name: "Performance Benchmarking",
      description: "Compare your portfolio performance against market indices and peer portfolios."
    },
    {
      name: "Dividend Tracking",
      description: "Comprehensive tracking of all dividend payments and income distributions."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Portfolio Management Features | Real World Asset Platform"
        description="Comprehensive portfolio management tools for tracking performance, managing risk, and optimizing your tokenized asset investments."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Portfolio Management
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional-grade portfolio management tools designed specifically for tokenized real-world assets.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Core Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/20">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Management Tools</h2>
            <div className="space-y-6">
              {tools.map((tool, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
                        <p className="text-muted-foreground">{tool.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Portfolio Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass-card border-border text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Real-time monitoring</div>
                </CardContent>
              </Card>
              <Card className="glass-card border-border text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Performance metrics</div>
                </CardContent>
              </Card>
              <Card className="glass-card border-border text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">AI</div>
                  <div className="text-sm text-muted-foreground">Powered insights</div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Benefits</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Centralized view of all tokenized asset investments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Automated tax reporting and compliance documentation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Professional-grade risk management tools</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Real-time performance tracking and analytics</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span>Smart rebalancing recommendations</span>
              </div>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/wallet" className="flex items-center">
                Access Your Portfolio <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioManagement;