
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const TokenizeCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Tokenize Your Assets?
        </h2>
        <p className="text-xl text-white/90 mb-8 leading-relaxed">
          Start your tokenization journey today and unlock the full potential of your real-world assets.
          Our expert team is ready to guide you through every step of the process.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
            <Link to="/tokenize/submit">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-white/10 border-white/20 text-white hover:bg-white/20">
            <Link to="/tokenize/faq">
              Have Questions?
              <MessageCircle className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TokenizeCTA;
