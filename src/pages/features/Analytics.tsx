import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, PieChart, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MarketAnalytics = () => {
  const features = [
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Performance Tracking",
      description: "Real-time monitoring of asset performance, ROI, and market value changes."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Market Trends",
      description: "Advanced analytics on market trends, price movements, and investment opportunities."
    },
    {
      icon: <PieChart className="h-8 w-8 text-primary" />,
      title: "Portfolio Analysis",
      description: "Comprehensive portfolio breakdown with risk assessment and diversification metrics."
    },
    {
      icon: <Activity className="h-8 w-8 text-primary" />,
      title: "Trading Insights",
      description: "AI-powered insights on optimal trading times and market sentiment analysis."
    }
  ];

  const metrics = [
    { label: "Total Assets Tracked", value: "2,500+" },
    { label: "Data Points Analyzed", value: "50M+" },
    { label: "Market Updates Per Day", value: "10,000+" },
    { label: "Accuracy Rate", value: "99.7%" }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Market Analytics Features | Real World Asset Platform"
        description="Advanced analytics and reporting tools for tracking performance, market trends, and investment opportunities in tokenized assets."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Market Analytics
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Powerful analytics tools provide deep insights into market trends, asset performance, and investment opportunities.
            </p>
          </header>

          <section className="mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <Card key={index} className="glass-card border-border text-center">
                  <CardContent className="p-6">
                    <div className="text-2xl font-bold text-primary mb-2">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Analytics Features</h2>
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
            <h2 className="text-3xl font-bold mb-8 text-center">Available Reports</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle>Performance Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Asset ROI analysis</li>
                    <li>• Dividend tracking</li>
                    <li>• Capital appreciation</li>
                    <li>• Benchmark comparisons</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle>Market Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Sector analysis</li>
                    <li>• Price trend forecasts</li>
                    <li>• Liquidity metrics</li>
                    <li>• Market sentiment</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle>Portfolio Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Asset allocation</li>
                    <li>• Risk assessment</li>
                    <li>• Diversification analysis</li>
                    <li>• Tax reporting</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle>Compliance Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Regulatory compliance</li>
                    <li>• Audit trails</li>
                    <li>• Transaction history</li>
                    <li>• KYC status updates</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/wallet" className="flex items-center">
                View Your Analytics <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalytics;