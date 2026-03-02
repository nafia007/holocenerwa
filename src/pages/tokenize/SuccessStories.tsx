
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Clock, 
  Building,
  Palette,
  Film,
  Coins,
  ArrowRight,
  Quote
} from "lucide-react";
import { Link } from "react-router-dom";

const SuccessStoriesPage = () => {
  const successStories = [
    {
      id: 1,
      title: "Manhattan Commercial Building",
      category: "Real Estate",
      icon: <Building className="h-6 w-6" />,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop",
      assetValue: "$45M",
      tokensIssued: "450,000",
      tokenPrice: "$100",
      fundingTime: "6 weeks",
      roi: "18%",
      investors: 2850,
      description: "Premium office building in Manhattan's Financial District with long-term corporate tenants.",
      highlights: [
        "Oversubscribed by 140% within first week",
        "Global investor participation from 23 countries", 
        "18% annual returns through rental income",
        "Successful secondary market trading"
      ],
      testimonial: {
        quote: "Tokenization allowed us to unlock liquidity from our real estate portfolio while maintaining operational control. The process was smooth and professional.",
        author: "Sarah Chen",
        role: "Property Developer"
      }
    },
    {
      id: 2,
      title: "Contemporary Art Collection",
      category: "Art & Collectibles",
      icon: <Palette className="h-6 w-6" />,
      image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400&h=250&fit=crop",
      assetValue: "$12M",
      tokensIssued: "120,000",
      tokenPrice: "$100",
      fundingTime: "3 weeks",
      roi: "24%",
      investors: 890,
      description: "Curated collection of 25 contemporary artworks from emerging and established artists.",
      highlights: [
        "Fractional ownership democratized art investment",
        "Expert curation increased collection value by 35%",
        "Strong appreciation in secondary markets",
        "Museum exhibition partnerships secured"
      ],
      testimonial: {
        quote: "This platform enabled me to share my passion for art with a global community of investors while providing excellent returns.",
        author: "Marcus Rodriguez",
        role: "Art Collector & Gallery Owner"
      }
    },
    {
      id: 3,
      title: "Independent Film Rights",
      category: "Film IP",
      icon: <Film className="h-6 w-6" />,
      image: "https://images.unsplash.com/photo-1489599808821-8dacce57a8be?w=400&h=250&fit=crop",
      assetValue: "$8M",
      tokensIssued: "80,000",
      tokenPrice: "$100",
      fundingTime: "4 weeks",
      roi: "32%",
      investors: 1240,
      description: "Distribution rights for award-winning independent film with global streaming potential.",
      highlights: [
        "Funded distribution to 45+ international markets",
        "Streaming platform acquisition exceeded projections",
        "Token holders received bonus from merchandising",
        "Sequel funding secured through same model"
      ],
      testimonial: {
        quote: "Tokenization gave our independent film the funding it needed to reach a global audience. Investors shared in our success story.",
        author: "Elena Vasquez",
        role: "Film Producer"
      }
    },
    {
      id: 4,
      title: "Precious Metals Vault",
      category: "Commodities",
      icon: <Coins className="h-6 w-6" />,
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=250&fit=crop",
      assetValue: "$25M",
      tokensIssued: "250,000",
      tokenPrice: "$100",
      fundingTime: "2 weeks",
      roi: "14%",
      investors: 3200,
      description: "Diversified precious metals portfolio including gold, silver, platinum, and rare earth elements.",
      highlights: [
        "Fastest funding completion in platform history",
        "Physical delivery option for large token holders",
        "Hedge against inflation provided steady returns",
        "Insurance coverage for complete portfolio"
      ],
      testimonial: {
        quote: "The transparency and security of tokenized precious metals investing gave me confidence to diversify my portfolio globally.",
        author: "James Thompson",
        role: "Investment Advisor"
      }
    }
  ];

  const platformStats = [
    { label: "Total Assets Tokenized", value: "$2.3B+", icon: <DollarSign className="h-6 w-6" /> },
    { label: "Successful Projects", value: "156", icon: <TrendingUp className="h-6 w-6" /> },
    { label: "Global Investors", value: "50K+", icon: <Users className="h-6 w-6" /> },
    { label: "Average ROI", value: "18.5%", icon: <Star className="h-6 w-6" /> }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Real Estate": return "bg-blue-600";
      case "Art & Collectibles": return "bg-purple-600";
      case "Film IP": return "bg-red-600";
      case "Commodities": return "bg-yellow-600";
      default: return "bg-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-900 to-emerald-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Star className="h-8 w-8 text-green-400" />
            <h1 className="text-4xl font-bold">Success Stories</h1>
          </div>
          <p className="text-xl text-green-100 max-w-3xl">
            Discover how asset owners and investors have achieved remarkable results 
            through our tokenization platform. Real assets, real returns, real success.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Platform Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {platformStats.map((stat, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700 text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-3 text-green-400">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Stories */}
        <div className="space-y-8">
          {successStories.map((story, index) => (
            <Card key={story.id} className="bg-gray-800/50 border-gray-700 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Image */}
                <div className="relative h-64 lg:h-auto">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getCategoryColor(story.category)} text-white`}>
                      {story.icon}
                      <span className="ml-1">{story.category}</span>
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-2 p-6">
                  <CardHeader className="p-0 pb-4">
                    <CardTitle className="text-white text-xl">{story.title}</CardTitle>
                    <p className="text-gray-300">{story.description}</p>
                  </CardHeader>

                  <CardContent className="p-0 space-y-6">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-gray-400 text-xs">Asset Value</div>
                        <div className="text-white font-semibold">{story.assetValue}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs">ROI</div>
                        <div className="text-green-400 font-semibold">{story.roi}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs">Investors</div>
                        <div className="text-blue-400 font-semibold">{story.investors.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs">Funding Time</div>
                        <div className="text-purple-400 font-semibold">{story.fundingTime}</div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div>
                      <h4 className="text-white font-semibold mb-2">Key Highlights</h4>
                      <ul className="space-y-1">
                        {story.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="flex items-start gap-2 text-gray-300 text-sm">
                            <Star className="h-3 w-3 text-yellow-400 mt-1 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                      <div className="flex items-start gap-3">
                        <Quote className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-gray-300 italic text-sm mb-2">"{story.testimonial.quote}"</p>
                          <div className="text-blue-400 font-semibold text-sm">{story.testimonial.author}</div>
                          <div className="text-gray-500 text-xs">{story.testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-700 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Create Your Success Story?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join hundreds of successful asset owners who have unlocked liquidity and created 
              new investment opportunities through tokenization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tokenize/submit">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/tokenize/calculator">
                <Button size="lg" variant="outline" className="border-gray-600">
                  Calculate Returns
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SuccessStoriesPage;
