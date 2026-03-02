
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, TrendingUp } from "lucide-react";

const TokenizeHero = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Transform Your Assets Into Digital Tokens
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Unlock the value of your real-world assets through blockchain tokenization. 
            Access global markets, increase liquidity, and democratize investment opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" asChild className="text-lg px-8 py-6">
              <Link to="/tokenize/submit">
                Start Tokenizing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6">
              <Link to="/tokenize/calculator">
                Calculate ROI
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Shield className="h-5 w-5 text-primary" />
              <span>SEC Compliant</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Increased Liquidity</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <ArrowRight className="h-5 w-5 text-primary" />
              <span>Global Access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenizeHero;
