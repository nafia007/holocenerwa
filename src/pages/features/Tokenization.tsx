import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, Lock, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TokenizationFeatures = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "ERC-3643 Compliance",
      description: "Built on the T-REX token standard for regulatory compliance across all jurisdictions."
    },
    {
      icon: <Lock className="h-8 w-8 text-primary" />,
      title: "Secure Smart Contracts",
      description: "Audited smart contracts with multi-layer security protocols and access controls."
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Legal Framework",
      description: "Integrated legal documentation and compliance checks for every tokenization."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "KYC/AML Integration",
      description: "Automated know-your-customer and anti-money laundering verification."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Compliant Tokenization Features | Real World Asset Platform"
        description="Discover our comprehensive tokenization features including ERC-3643 compliance, secure smart contracts, and integrated legal frameworks."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Compliant Tokenization
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform ensures full regulatory compliance while providing cutting-edge tokenization technology for real-world assets.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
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

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Tokenization Process</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Asset Evaluation</h3>
                  <p className="text-muted-foreground">Comprehensive assessment of asset value, legal structure, and tokenization suitability.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Legal Framework Setup</h3>
                  <p className="text-muted-foreground">Creation of compliant legal structures and documentation for the tokenized asset.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Smart Contract Deployment</h3>
                  <p className="text-muted-foreground">Deployment of audited, compliant smart contracts with proper access controls.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Token Distribution</h3>
                  <p className="text-muted-foreground">Secure distribution of tokens to verified investors through our compliant platform.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/tokenize/submit" className="flex items-center">
                Start Tokenization <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenizationFeatures;