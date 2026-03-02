
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Calculator, 
  FileText, 
  Shield, 
  TrendingUp, 
  Users, 
  Zap 
} from "lucide-react";

const TokenizeFeatures = () => {
  const features = [
    {
      icon: Calculator,
      title: "ROI Calculator",
      description: "Calculate potential returns and tokenization costs for your assets.",
      link: "/tokenize/calculator",
      linkText: "Calculate Now"
    },
    {
      icon: FileText,
      title: "Asset Valuation",
      description: "Professional asset valuation services to determine fair market value.",
      link: "/tokenize/valuation",
      linkText: "Get Valuation"
    },
    {
      icon: Shield,
      title: "Compliance Support",
      description: "Navigate regulatory requirements with our compliance experts.",
      link: "/tokenize/compliance",
      linkText: "Learn More"
    },
    {
      icon: TrendingUp,
      title: "Success Stories",
      description: "See how others have successfully tokenized their assets.",
      link: "/tokenize/success-stories",
      linkText: "View Stories"
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description: "Work with our team of tokenization and blockchain experts.",
      link: "/tokenize/process",
      linkText: "Meet Our Team"
    },
    {
      icon: Zap,
      title: "Fast Process",
      description: "Streamlined tokenization process from application to launch.",
      link: "/tokenize/roadmap",
      linkText: "View Timeline"
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Our Platform?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We provide end-to-end tokenization services with expert guidance every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild className="w-full">
                  <Link to={feature.link}>{feature.linkText}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TokenizeFeatures;
