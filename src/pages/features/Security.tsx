import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, Eye, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EnterpriseSecurity = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Multi-Layer Protection",
      description: "Advanced security protocols including encryption, firewalls, and intrusion detection systems."
    },
    {
      icon: <Lock className="h-8 w-8 text-primary" />,
      title: "Multi-Signature Wallets",
      description: "Enterprise-grade multi-signature authorization for all high-value transactions."
    },
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: "24/7 Monitoring",
      description: "Continuous monitoring of all platform activities with real-time threat detection."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Access Controls",
      description: "Role-based access controls with granular permissions and audit trails."
    }
  ];

  const certifications = [
    "SOC 2 Type II Compliant",
    "ISO 27001 Certified",
    "GDPR Compliant",
    "PCI DSS Level 1",
    "CCPA Compliant",
    "Regular Security Audits"
  ];

  const measures = [
    {
      category: "Data Protection",
      items: ["AES-256 encryption", "Zero-knowledge architecture", "Secure key management", "Data minimization"]
    },
    {
      category: "Access Security",
      items: ["2FA/MFA required", "Biometric authentication", "Session management", "IP whitelisting"]
    },
    {
      category: "Infrastructure",
      items: ["AWS security groups", "DDoS protection", "Load balancing", "Failover systems"]
    },
    {
      category: "Compliance",
      items: ["Regular audits", "Penetration testing", "Vulnerability scans", "Incident response"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Enterprise Security Features | Real World Asset Platform"
        description="Bank-level security protocols, multi-signature authorizations, and comprehensive security measures protecting your tokenized asset investments."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Enterprise Security
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bank-level security protocols and comprehensive protection measures ensure your tokenized assets are always secure.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Security Features</h2>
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
            <h2 className="text-3xl font-bold mb-8 text-center">Security Measures</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {measures.map((measure, index) => (
                <Card key={index} className="glass-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{measure.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {measure.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-3 text-sm">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Certifications & Compliance</h2>
            <Card className="glass-card border-border">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Security Process</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Identity Verification</h3>
                  <p className="text-muted-foreground">Multi-factor authentication and biometric verification for all users.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Transaction Authorization</h3>
                  <p className="text-muted-foreground">Multi-signature requirements for all high-value transactions and transfers.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Continuous Monitoring</h3>
                  <p className="text-muted-foreground">24/7 surveillance with AI-powered threat detection and response systems.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">4</div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Incident Response</h3>
                  <p className="text-muted-foreground">Rapid response protocols with automated containment and recovery procedures.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/kyc" className="flex items-center">
                Start Secure Verification <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseSecurity;