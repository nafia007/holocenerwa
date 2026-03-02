import React from 'react';
import { Link } from 'react-router-dom';
import { Separator } from "@/components/ui/separator";
import { 
  Building, 
  Mail, 
  MapPin, 
  Phone,
  Twitter,
  Linkedin,
  Github
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">HoloceneRWA</h3>
            <p className="text-muted-foreground text-sm">
              Democratizing access to real-world assets through blockchain tokenization.
            </p>
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Github className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/marketplace" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Marketplace
              </Link>
              <Link to="/tokenize" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Tokenize Assets
              </Link>
              <Link to="/explore" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Explore
              </Link>
              <Link to="/learn" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Learn
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Services</h4>
            <div className="space-y-2">
              <Link to="/tokenize/calculator" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                ROI Calculator
              </Link>
              <Link to="/tokenize/valuation" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Asset Valuation
              </Link>
              <Link to="/revenue" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Revenue Model
              </Link>
              <Link to="/tokenize/compliance" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Compliance
              </Link>
              <Link to="/tokenize/faq" className="block text-muted-foreground hover:text-foreground text-sm transition-colors">
                Support
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <span>hello@holocenerwa.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="hover:text-foreground transition-colors">
              Cookie Policy
            </Link>
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>© {currentYear} HoloceneRWA. All rights reserved.</p>
            <p className="mt-1">
              Made with ❤️ by{' '}
              <span className="text-foreground font-medium">Holocene Films</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;