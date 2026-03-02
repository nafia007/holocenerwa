import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Scale, Globe, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LegalDocumentation = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Automated Generation",
      description: "Smart contracts automatically generate required legal documentation for each tokenization."
    },
    {
      icon: <Scale className="h-8 w-8 text-primary" />,
      title: "Multi-Jurisdiction Support",
      description: "Legal frameworks compliant with regulations in US, EU, Singapore, and other major jurisdictions."
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Cross-Border Compliance",
      description: "Seamless handling of international investments with proper legal documentation."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "Legal Review Process",
      description: "Every document is reviewed by our network of qualified legal professionals."
    }
  ];

  const documents = [
    "Private Placement Memorandum (PPM)",
    "Subscription Agreements",
    "Operating Agreements",
    "Tokenization Legal Opinions",
    "Regulatory Compliance Reports",
    "KYC/AML Documentation",
    "Transfer Restriction Agreements",
    "Dividend Distribution Agreements"
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Legal Documentation Features | Real World Asset Platform"
        description="Comprehensive legal documentation and compliance frameworks for tokenized real-world assets across multiple jurisdictions."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Legal Documentation
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive legal frameworks and automated documentation ensure full compliance for your tokenized assets.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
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
            <h2 className="text-3xl font-bold mb-8 text-center">Generated Documents</h2>
            <Card className="glass-card border-border">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Legal Process</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Asset Analysis</h3>
                  <p className="text-muted-foreground">Legal review of asset structure, ownership, and tokenization viability.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Jurisdiction Selection</h3>
                  <p className="text-muted-foreground">Determine optimal legal structure based on asset location and investor base.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Document Generation</h3>
                  <p className="text-muted-foreground">Automated creation of all required legal documentation with smart contract integration.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Legal Review</h3>
                  <p className="text-muted-foreground">Professional legal review and approval before token deployment.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/tokenize/compliance" className="flex items-center">
                Learn About Compliance <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalDocumentation;