import { Shield, Layers, FileText, ChevronRight, Briefcase, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const FeatureSection = () => {
  const features = [
    {
      icon: <Shield className="h-12 w-12 text-blue-500" />,
      title: "Compliant Tokenization",
      description: "Our ERC-3643 compliant platform ensures all assets are tokenized following regulatory standards across jurisdictions.",
      link: "/features/tokenization"
    },
    {
      icon: <Layers className="h-12 w-12 text-blue-500" />,
      title: "Fractional Ownership",
      description: "Access high-value assets through fractional investment, lowering barriers to entry for premium investment opportunities.",
      link: "/features/fractional"
    },
    {
      icon: <FileText className="h-12 w-12 text-blue-500" />,
      title: "Legal Documentation",
      description: "Automated generation of comprehensive legal documentation integrated with the tokenization process.",
      link: "/features/legal"
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-blue-500" />,
      title: "Market Analytics",
      description: "Advanced analytics and reporting tools to track performance, market trends, and investment opportunities.",
      link: "/features/analytics"
    },
    {
      icon: <Briefcase className="h-12 w-12 text-blue-500" />,
      title: "Portfolio Management",
      description: "Comprehensive tools for managing your tokenized asset portfolio including performance tracking and tax reporting.",
      link: "/features/portfolio"
    },
    {
      icon: <Shield className="h-12 w-12 text-blue-500" />,
      title: "Enterprise Security",
      description: "Bank-level security protocols, multi-signature authorizations, and regular security audits protect your investments.",
      link: "/features/security"
    }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-950 to-gray-900 py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 relative inline-block">
            Platform Features
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 w-20 bg-blue-500"></span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our comprehensive tokenization platform provides all the tools needed for compliant, 
            secure, and efficient digital asset management.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 group"
            >
              <div className="mb-5 p-3 bg-blue-900/20 inline-block rounded-lg group-hover:bg-blue-900/30 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">{feature.title}</h3>
              <p className="text-gray-400 mb-5 h-24">{feature.description}</p>
              <Button variant="ghost" asChild className="text-blue-400 p-0 flex items-center hover:text-blue-300 group-hover:translate-x-1 transition-transform">
                <Link to={feature.link}>
                  Learn more <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <span className="flex items-center">
              Explore All Features <ArrowRight className="ml-2 h-5 w-5" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
